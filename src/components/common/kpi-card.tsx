import { memo, type ComponentType } from "react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface KpiCardProps {
  label: string;
  value: string;
  change?: number;
  hint?: string;
  icon: ComponentType<{ className?: string }>;
  tone?: "primary" | "success" | "warning" | "danger" | "info";
  invertChange?: boolean;
}

const TONES: Record<NonNullable<KpiCardProps["tone"]>, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/15 text-warning",
  danger: "bg-destructive/10 text-destructive",
  info: "bg-info/10 text-info",
};

export const KpiCard = memo(function KpiCard({
  label,
  value,
  change,
  hint,
  icon: Icon,
  tone = "primary",
  invertChange = false,
}: KpiCardProps) {
  const positive = change === undefined ? null : invertChange ? change < 0 : change > 0;
  const TrendIcon = change === undefined || change === 0 ? Minus : change > 0 ? ArrowUpRight : ArrowDownRight;

  return (
    <div className="surface-card animate-rise group p-5 transition-shadow duration-300 hover:shadow-[var(--shadow-elevated)]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
        <span className={cn("grid size-9 place-items-center rounded-lg transition-transform group-hover:scale-105", TONES[tone])}>
          <Icon className="size-4.5" />
        </span>
      </div>
      <p className="mt-3 text-2xl font-semibold tabular-nums">{value}</p>
      <div className="mt-2 flex items-center gap-2 text-xs">
        {change !== undefined && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-medium tabular-nums",
              positive === null || change === 0
                ? "bg-muted text-muted-foreground"
                : positive
                  ? "bg-success/10 text-success"
                  : "bg-destructive/10 text-destructive",
            )}
          >
            <TrendIcon className="size-3" />
            {Math.abs(change).toFixed(1)}%
          </span>
        )}
        {hint && <span className="text-muted-foreground">{hint}</span>}
      </div>
    </div>
  );
});
