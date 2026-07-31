import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Brain, Cpu, Loader2, Sparkles, Target } from "lucide-react";
import { propertiesQuery, runPrediction } from "@/lib/api/endpoints";
import { PageHeader } from "@/components/common/page-header";
import { ChartCard } from "@/components/common/chart-card";
import { RiskBadge } from "@/components/common/status-badges";
import { KpiCard } from "@/components/common/kpi-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { inr, num } from "@/lib/format";
import type { PredictionResult, Property } from "@/lib/mock/data";

export const Route = createFileRoute("/_app/predictions")({
  head: () => ({
    meta: [
      { title: "AI Predictions | GVMC Early Intervention" },
      {
        name: "description",
        content: "Random Forest default risk scoring with explanations and recommended recovery actions.",
      },
      { property: "og:title", content: "AI Predictions | GVMC Early Intervention" },
      { property: "og:description", content: "Explainable default risk scores and recommended recovery actions." },
    ],
  }),
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(propertiesQuery());
  },
  component: PredictionsPage,
});

const FEATURE_WEIGHTS = [
  { feature: "Delay days", weight: 34 },
  { feature: "Previous late payments", weight: 26 },
  { feature: "Outstanding ratio", weight: 24 },
  { feature: "Property tax amount", weight: 10 },
  { feature: "Ward / Zone profile", weight: 6 },
];

function PredictionsPage() {
  const { data: properties } = useSuspenseQuery(propertiesQuery());
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Property | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [running, setRunning] = useState(false);

  const queue = useMemo(
    () =>
      properties
        .filter((p) => p.riskCategory === "Critical" || p.riskCategory === "High")
        .filter((p) => !query || p.assessmentNumber.includes(query) || p.ownerName.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 15),
    [properties, query],
  );

  const predict = async (p: Property) => {
    setSelected(p);
    setRunning(true);
    setResult(null);
    const res = await runPrediction(p);
    setResult(res);
    setRunning(false);
  };

  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="AI Predictions"
        description="Random Forest Classifier · v3.1 · trained on 5 years of assessment and payment history"
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Model Precision" value="94.2%" change={1.1} icon={Target} tone="success" />
        <KpiCard label="Recall" value="91.5%" change={0.6} icon={Sparkles} tone="info" />
        <KpiCard label="Assessments Scored" value={num(properties.length)} change={2.4} icon={Cpu} />
        <KpiCard label="Intervention Queue" value={num(queue.length)} change={-3.2} invertChange icon={Brain} tone="warning" />
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-3">
        <ChartCard
          title="Intervention Queue"
          description="Highest-risk assessments awaiting officer action"
          className="xl:col-span-2"
          action={
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search assessment or owner"
              className="h-9 w-56"
            />
          }
        >
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/60">
                  <TableHead>Assessment</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Ward</TableHead>
                  <TableHead>Outstanding</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Risk</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {queue.map((p) => (
                  <TableRow key={p.propertyId} className="text-sm">
                    <TableCell className="tabular-nums">{p.assessmentNumber}</TableCell>
                    <TableCell className="whitespace-nowrap">{p.ownerName}</TableCell>
                    <TableCell className="whitespace-nowrap">{p.ward}</TableCell>
                    <TableCell className="whitespace-nowrap tabular-nums">{inr(p.outstandingAmount)}</TableCell>
                    <TableCell className="tabular-nums font-medium">{p.predictionScore.toFixed(2)}</TableCell>
                    <TableCell>
                      <RiskBadge risk={p.riskCategory} />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline" onClick={() => predict(p)}>
                        Run Prediction
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </ChartCard>

        <div className="space-y-4">
          <ChartCard title="Prediction Result" description="Explainable output from the scoring service">
            {!selected && <p className="py-10 text-center text-sm text-muted-foreground">Select an assessment and run a prediction.</p>}
            {selected && running && (
              <div className="flex flex-col items-center gap-2 py-10 text-sm text-muted-foreground">
                <Loader2 className="size-5 animate-spin text-primary" /> Scoring assessment {selected.assessmentNumber}…
              </div>
            )}
            {result && !running && (
              <div className="space-y-4">
                <div>
                  <div className="flex items-end justify-between">
                    <span className="text-3xl font-semibold tabular-nums">{result.probability.toFixed(2)}</span>
                    <RiskBadge risk={result.riskCategory} />
                  </div>
                  <Progress value={result.probability * 100} className="mt-3" />
                  <p className="mt-1.5 text-xs text-muted-foreground">Default probability for {result.assessmentNumber}</p>
                </div>
                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Reasons</p>
                  <ul className="space-y-1.5 text-sm">
                    {result.reasons.map((r) => (
                      <li key={r} className="flex gap-2">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-accent/30 bg-accent/10 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">Recommended action</p>
                  <p className="mt-1 text-sm">{result.recommendedAction}</p>
                </div>
              </div>
            )}
          </ChartCard>

          <ChartCard title="Feature Importance" description="Relative contribution to the risk score">
            <div className="space-y-3">
              {FEATURE_WEIGHTS.map((f) => (
                <div key={f.feature}>
                  <div className="flex justify-between text-xs">
                    <span>{f.feature}</span>
                    <span className="tabular-nums text-muted-foreground">{f.weight}%</span>
                  </div>
                  <Progress value={f.weight * 2.5} className="mt-1.5 h-1.5" />
                </div>
              ))}
            </div>
          </ChartCard>
        </div>
      </div>
    </div>
  );
}
