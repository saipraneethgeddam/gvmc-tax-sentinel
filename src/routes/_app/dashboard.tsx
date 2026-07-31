import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  AlertTriangle,
  Banknote,
  Building2,
  Gauge,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  Siren,
  TrendingDown,
  Wallet,
} from "lucide-react";
import { dashboardQuery } from "@/lib/api/endpoints";
import { KpiCard } from "@/components/common/kpi-card";
import { ChartCard } from "@/components/common/chart-card";
import { PageHeader } from "@/components/common/page-header";
import {
  CollectionChart,
  EfficiencyChart,
  GroupBarChart,
  OutstandingTrendChart,
  PredictionTrendChart,
  RiskPieChart,
} from "@/components/charts";
import { inr, num, pct } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({
    meta: [
      { title: "Revenue Dashboard | GVMC Early Intervention" },
      {
        name: "description",
        content:
          "Live KPIs, AI risk distribution and collection trends for GVMC property tax default early intervention.",
      },
      { property: "og:title", content: "Revenue Dashboard | GVMC Early Intervention" },
      { property: "og:description", content: "Live KPIs and AI risk analytics for GVMC property tax revenue." },
    ],
  }),
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(dashboardQuery());
  },
  component: DashboardPage,
});

function DashboardPage() {
  const { data } = useSuspenseQuery(dashboardQuery());
  const k = data.kpis;

  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="Revenue Dashboard"
        description="Financial year 2026–27 · Consolidated view across 8 zones and 40 wards"
        actions={
          <Badge variant="outline" className="gap-1.5 border-success/40 bg-success/10 text-success">
            <span className="size-1.5 rounded-full bg-success" /> Model synced 12 min ago
          </Badge>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard label="Total Properties" value={num(k.totalProperties)} change={2.4} icon={Building2} hint="vs last cycle" />
        <KpiCard label="Total Tax Collection" value={inr(k.totalCollection, true)} change={8.1} icon={Banknote} tone="success" />
        <KpiCard
          label="Outstanding Tax"
          value={inr(k.outstandingTax, true)}
          change={-4.6}
          invertChange
          icon={Wallet}
          tone="warning"
        />
        <KpiCard label="Critical Risk" value={num(k.critical)} change={5.2} invertChange icon={Siren} tone="danger" hint="≥ 0.90" />
        <KpiCard label="High Risk" value={num(k.high)} change={-1.8} invertChange icon={ShieldAlert} tone="warning" hint="0.70–0.89" />
        <KpiCard label="Medium Risk" value={num(k.medium)} change={0.9} icon={AlertTriangle} tone="info" hint="0.40–0.69" />
        <KpiCard label="Low Risk" value={num(k.low)} change={3.3} icon={ShieldCheck} tone="success" hint="< 0.40" />
        <KpiCard label="Today's Alerts" value={num(k.todaysAlerts)} change={12.5} icon={TrendingDown} tone="danger" />
        <KpiCard label="SMS Sent Today" value={num(k.smsSentToday)} change={18.2} icon={MessageSquare} tone="info" />
        <KpiCard label="Collection Efficiency" value={pct(k.collectionEfficiency)} change={1.7} icon={Gauge} tone="success" />
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-3">
        <ChartCard
          title="Monthly Property Tax Collection"
          description="Collection against demand target (₹ crore)"
          className="xl:col-span-2"
        >
          <CollectionChart data={data.monthly} />
        </ChartCard>
        <ChartCard title="Risk Distribution" description="AI-scored assessments by risk band">
          <RiskPieChart data={data.riskDistribution} />
        </ChartCard>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <ChartCard title="Monthly Prediction Trend" description="Predicted vs actual defaulters">
          <PredictionTrendChart data={data.monthly} />
        </ChartCard>
        <ChartCard title="Outstanding Tax Trend" description="Unrecovered demand by month">
          <OutstandingTrendChart data={data.monthly} />
        </ChartCard>
        <ChartCard title="Ward-wise Collection" description="Top 12 wards by collection">
          <GroupBarChart data={data.wards} />
        </ChartCard>
        <ChartCard title="Zone-wise Collection" description="All eight municipal zones">
          <GroupBarChart data={data.zones} />
        </ChartCard>
        <ChartCard title="Collection Efficiency Trend" description="Realisation rate against demand" className="xl:col-span-2">
          <EfficiencyChart data={data.monthly} />
        </ChartCard>
      </div>
    </div>
  );
}
