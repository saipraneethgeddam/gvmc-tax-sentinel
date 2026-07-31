import { memo } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { GroupStat, MonthlyPoint } from "@/lib/mock/data";

const AXIS = { stroke: "var(--color-muted-foreground)", fontSize: 11 } as const;

const tooltipStyle = {
  backgroundColor: "var(--color-popover)",
  border: "1px solid var(--color-border)",
  borderRadius: "0.6rem",
  fontSize: "12px",
  color: "var(--color-popover-foreground)",
} as const;

const crore = (v: number) => `₹${(v / 1_00_00_000).toFixed(1)}Cr`;

export const CollectionChart = memo(function CollectionChart({ data }: { data: MonthlyPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ left: -12, right: 8, top: 8 }}>
        <defs>
          <linearGradient id="gCollection" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.45} />
            <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
        <XAxis dataKey="month" tick={AXIS} tickLine={false} axisLine={false} />
        <YAxis tick={AXIS} tickLine={false} axisLine={false} tickFormatter={crore} />
        <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => crore(v)} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Area
          type="monotone"
          dataKey="collection"
          name="Collection"
          stroke="var(--color-chart-1)"
          fill="url(#gCollection)"
          strokeWidth={2}
        />
        <Line type="monotone" dataKey="target" name="Target" stroke="var(--color-chart-2)" strokeWidth={2} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
});

export const PredictionTrendChart = memo(function PredictionTrendChart({ data }: { data: MonthlyPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ left: -18, right: 8, top: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
        <XAxis dataKey="month" tick={AXIS} tickLine={false} axisLine={false} />
        <YAxis tick={AXIS} tickLine={false} axisLine={false} />
        <Tooltip contentStyle={tooltipStyle} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Line
          type="monotone"
          dataKey="predictedDefaulters"
          name="Predicted defaulters"
          stroke="var(--color-chart-4)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          type="monotone"
          dataKey="actualDefaulters"
          name="Actual defaulters"
          stroke="var(--color-chart-1)"
          strokeWidth={2}
          strokeDasharray="5 4"
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
});

const RISK_COLORS = ["var(--color-destructive)", "var(--color-warning)", "var(--color-info)", "var(--color-success)"];

export const RiskPieChart = memo(function RiskPieChart({ data }: { data: { name: string; value: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={62} outerRadius={95} paddingAngle={3}>
          {data.map((entry, i) => (
            <Cell key={entry.name} fill={RISK_COLORS[i % RISK_COLORS.length]} stroke="var(--color-card)" strokeWidth={2} />
          ))}
        </Pie>
        <Tooltip contentStyle={tooltipStyle} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
      </PieChart>
    </ResponsiveContainer>
  );
});

export const GroupBarChart = memo(function GroupBarChart({
  data,
  horizontal = false,
  height = 300,
}: {
  data: GroupStat[];
  horizontal?: boolean;
  height?: number;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout={horizontal ? "vertical" : "horizontal"} margin={{ left: horizontal ? 8 : -14, right: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={!horizontal} horizontal={horizontal} />
        {horizontal ? (
          <>
            <XAxis type="number" tick={AXIS} tickLine={false} axisLine={false} tickFormatter={crore} />
            <YAxis type="category" dataKey="name" tick={AXIS} tickLine={false} axisLine={false} width={70} />
          </>
        ) : (
          <>
            <XAxis dataKey="name" tick={AXIS} tickLine={false} axisLine={false} interval={0} angle={-35} height={54} textAnchor="end" />
            <YAxis tick={AXIS} tickLine={false} axisLine={false} tickFormatter={crore} />
          </>
        )}
        <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => crore(v)} cursor={{ fill: "var(--color-muted)" }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar dataKey="collection" name="Collected" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="outstanding" name="Outstanding" fill="var(--color-chart-4)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
});

export const OutstandingTrendChart = memo(function OutstandingTrendChart({ data }: { data: MonthlyPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ left: -12, right: 8, top: 8 }}>
        <defs>
          <linearGradient id="gOutstanding" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-chart-4)" stopOpacity={0.4} />
            <stop offset="100%" stopColor="var(--color-chart-4)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
        <XAxis dataKey="month" tick={AXIS} tickLine={false} axisLine={false} />
        <YAxis tick={AXIS} tickLine={false} axisLine={false} tickFormatter={crore} />
        <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => crore(v)} />
        <Area
          type="monotone"
          dataKey="outstanding"
          name="Outstanding"
          stroke="var(--color-chart-4)"
          fill="url(#gOutstanding)"
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
});

export const EfficiencyChart = memo(function EfficiencyChart({ data }: { data: MonthlyPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ left: -20, right: 8, top: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
        <XAxis dataKey="month" tick={AXIS} tickLine={false} axisLine={false} />
        <YAxis tick={AXIS} tickLine={false} axisLine={false} domain={[60, 100]} tickFormatter={(v) => `${v}%`} />
        <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v}%`} />
        <Line
          type="monotone"
          dataKey="efficiency"
          name="Efficiency"
          stroke="var(--color-chart-2)"
          strokeWidth={2.5}
          dot={{ r: 3 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
});
