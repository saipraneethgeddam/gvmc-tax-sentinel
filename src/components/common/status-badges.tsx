import { cn } from "@/lib/utils";
import { RISK_STYLES, type RiskCategory } from "@/lib/mock/data";

export function RiskBadge({ risk, className }: { risk: RiskCategory; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium",
        RISK_STYLES[risk],
        className,
      )}
    >
      {risk}
    </span>
  );
}

const STATUS_STYLES: Record<string, string> = {
  Paid: "bg-success/10 text-success border-success/30",
  "Partially Paid": "bg-info/10 text-info border-info/30",
  Unpaid: "bg-muted text-muted-foreground border-border",
  Overdue: "bg-destructive/10 text-destructive border-destructive/30",
  Delivered: "bg-success/10 text-success border-success/30",
  Pending: "bg-warning/15 text-warning border-warning/40",
  Failed: "bg-destructive/10 text-destructive border-destructive/30",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium",
        STATUS_STYLES[status] ?? "bg-muted text-muted-foreground border-border",
      )}
    >
      {status}
    </span>
  );
}
