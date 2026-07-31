import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { FileSpreadsheet, FileText } from "lucide-react";
import { toast } from "sonner";
import { analyticsQuery } from "@/lib/api/endpoints";
import { PageHeader } from "@/components/common/page-header";
import { ChartCard } from "@/components/common/chart-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { downloadCsv, inr, num, pct } from "@/lib/format";
import type { GroupStat } from "@/lib/mock/data";

export const Route = createFileRoute("/_app/reports")({
  head: () => ({
    meta: [
      { title: "Reports | GVMC Early Intervention" },
      {
        name: "description",
        content: "Monthly, ward-wise and zone-wise property tax reports with PDF and CSV export for GVMC Revenue.",
      },
      { property: "og:title", content: "Reports | GVMC Early Intervention" },
      { property: "og:description", content: "Monthly, ward and zone revenue reports with export options." },
    ],
  }),
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(analyticsQuery());
  },
  component: ReportsPage,
});

function ReportsPage() {
  const { data } = useSuspenseQuery(analyticsQuery());

  const exportPdf = () =>
    toast.info("PDF generation queued", { description: "The report service will email the signed PDF to your GVMC inbox." });

  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="Reports"
        description="Statutory and operational reports for the Revenue Department"
        actions={
          <>
            <Button variant="outline" onClick={exportPdf}>
              <FileText className="mr-2 size-4" /> Export PDF
            </Button>
            <Button
              onClick={() => downloadCsv("gvmc-ward-report.csv", data.wards as unknown as Record<string, unknown>[])}
            >
              <FileSpreadsheet className="mr-2 size-4" /> Export CSV
            </Button>
          </>
        }
      />

      <Tabs defaultValue="monthly">
        <TabsList>
          <TabsTrigger value="monthly">Monthly Reports</TabsTrigger>
          <TabsTrigger value="ward">Ward Reports</TabsTrigger>
          <TabsTrigger value="zone">Zone Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="monthly" className="mt-4">
          <ChartCard title="Monthly Collection Report" description="Demand, collection and realisation by month">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/60">
                    <TableHead>Month</TableHead>
                    <TableHead>Demand</TableHead>
                    <TableHead>Collected</TableHead>
                    <TableHead>Outstanding</TableHead>
                    <TableHead>Predicted defaulters</TableHead>
                    <TableHead>Actual defaulters</TableHead>
                    <TableHead>Efficiency</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.monthly.map((m) => (
                    <TableRow key={m.month} className="text-sm">
                      <TableCell className="font-medium">{m.month}</TableCell>
                      <TableCell className="tabular-nums">{inr(m.target, true)}</TableCell>
                      <TableCell className="tabular-nums">{inr(m.collection, true)}</TableCell>
                      <TableCell className="tabular-nums">{inr(m.outstanding, true)}</TableCell>
                      <TableCell className="tabular-nums">{num(m.predictedDefaulters)}</TableCell>
                      <TableCell className="tabular-nums">{num(m.actualDefaulters)}</TableCell>
                      <TableCell className="tabular-nums font-medium">{pct(m.efficiency)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </ChartCard>
        </TabsContent>

        <TabsContent value="ward" className="mt-4">
          <GroupReport title="Ward Report" rows={data.wards} label="Ward" />
        </TabsContent>
        <TabsContent value="zone" className="mt-4">
          <GroupReport title="Zone Report" rows={data.zones} label="Zone" />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function GroupReport({ title, rows, label }: { title: string; rows: GroupStat[]; label: string }) {
  return (
    <ChartCard title={title} description={`Collection performance by ${label.toLowerCase()}`}>
      <div className="max-h-[560px] overflow-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/60">
              <TableHead>{label}</TableHead>
              <TableHead>Properties</TableHead>
              <TableHead>Collected</TableHead>
              <TableHead>Outstanding</TableHead>
              <TableHead>High-risk</TableHead>
              <TableHead>Efficiency</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r) => (
              <TableRow key={r.name} className="text-sm">
                <TableCell className="font-medium">{r.name}</TableCell>
                <TableCell className="tabular-nums">{num(r.properties)}</TableCell>
                <TableCell className="tabular-nums">{inr(r.collection, true)}</TableCell>
                <TableCell className="tabular-nums">{inr(r.outstanding, true)}</TableCell>
                <TableCell className="tabular-nums">{num(r.defaulters)}</TableCell>
                <TableCell className="tabular-nums font-medium">{pct(r.efficiency)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </ChartCard>
  );
}
