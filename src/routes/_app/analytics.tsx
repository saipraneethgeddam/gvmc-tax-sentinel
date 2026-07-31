import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Award, Gauge, TrendingUp, Users } from "lucide-react";
import { analyticsQuery } from "@/lib/api/endpoints";
import { PageHeader } from "@/components/common/page-header";
import { ChartCard } from "@/components/common/chart-card";
import { KpiCard } from "@/components/common/kpi-card";
import {
  CollectionChart,
  EfficiencyChart,
  GroupBarChart,
  PredictionTrendChart,
  RiskPieChart,
} from "@/components/charts";
import { inr, num, pct } from "@/lib/format";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics | GVMC Early Intervention" },
      {
        name: "description",
        content: "Ward and zone rankings, revenue trends, defaulter trends and AI prediction summary for GVMC.",
      },
      { property: "og:title", content: "Analytics | GVMC Early Intervention" },
      { property: "og:description", content: "Ward and zone performance analytics for GVMC property tax revenue." },
    ],
  }),
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(analyticsQuery());
  },
  component: AnalyticsPage,
});

function AnalyticsPage() {
  const { data } = useSuspenseQuery(analyticsQuery());
  const topWard = data.wards[0];
  const bottomWard = data.wards[data.wards.length - 1];

  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader title="Analytics" description="Comparative performance across wards, zones and prediction cycles" />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Best Performing Ward" value={topWard?.name ?? "—"} hint={pct(topWard?.efficiency ?? 0)} icon={Award} tone="success" />
        <KpiCard label="Lowest Efficiency Ward" value={bottomWard?.name ?? "—"} hint={pct(bottomWard?.efficiency ?? 0)} icon={Gauge} tone="danger" />
        <KpiCard label="Overall Efficiency" value={pct(data.kpis.collectionEfficiency)} change={1.7} icon={TrendingUp} tone="info" />
        <KpiCard label="At-Risk Owners" value={num(data.kpis.critical + data.kpis.high)} change={-2.9} invertChange icon={Users} tone="warning" />
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-2">
        <ChartCard title="Revenue Trend" description="Monthly collection against demand">
          <CollectionChart data={data.monthly} />
        </ChartCard>
        <ChartCard title="Defaulter Trend" description="Predicted vs actual defaulters">
          <PredictionTrendChart data={data.monthly} />
        </ChartCard>
        <ChartCard title="Zone Ranking" description="Collection and outstanding by zone">
          <GroupBarChart data={data.zones} horizontal height={320} />
        </ChartCard>
        <ChartCard title="Collection Efficiency" description="Realisation rate trend">
          <EfficiencyChart data={data.monthly} />
        </ChartCard>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <ChartCard title="Ward Ranking" description="Top 10 wards by realisation" className="xl:col-span-2">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/60">
                  <TableHead>#</TableHead>
                  <TableHead>Ward</TableHead>
                  <TableHead>Properties</TableHead>
                  <TableHead>Collected</TableHead>
                  <TableHead>Outstanding</TableHead>
                  <TableHead>High-risk</TableHead>
                  <TableHead>Efficiency</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.wards.slice(0, 10).map((w, i) => (
                  <TableRow key={w.name} className="text-sm">
                    <TableCell className="tabular-nums text-muted-foreground">{i + 1}</TableCell>
                    <TableCell className="font-medium">{w.name}</TableCell>
                    <TableCell className="tabular-nums">{num(w.properties)}</TableCell>
                    <TableCell className="tabular-nums">{inr(w.collection, true)}</TableCell>
                    <TableCell className="tabular-nums">{inr(w.outstanding, true)}</TableCell>
                    <TableCell className="tabular-nums">{num(w.defaulters)}</TableCell>
                    <TableCell className="tabular-nums font-medium">{pct(w.efficiency)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </ChartCard>

        <div className="space-y-4">
          <ChartCard title="AI Prediction Summary" description="Current risk distribution">
            <RiskPieChart data={data.riskDistribution} />
          </ChartCard>
          <ChartCard title="Risk Heat Map" description="Ward-level default intensity (GIS layer pending)">
            <div className="grid grid-cols-8 gap-1.5">
              {data.wards.map((w) => {
                const intensity = w.defaulters / Math.max(1, w.properties);
                return (
                  <div
                    key={w.name}
                    title={`${w.name} · ${(intensity * 100).toFixed(0)}% high-risk`}
                    className={cn(
                      "aspect-square rounded-md transition-transform hover:scale-110",
                      intensity > 0.45
                        ? "bg-destructive/80"
                        : intensity > 0.35
                          ? "bg-warning/80"
                          : intensity > 0.25
                            ? "bg-info/70"
                            : "bg-success/70",
                    )}
                  />
                );
              })}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Placeholder tile map — GIS ward boundary overlay will replace this once the GVMC spatial service is wired.
            </p>
          </ChartCard>
        </div>
      </div>
    </div>
  );
}
