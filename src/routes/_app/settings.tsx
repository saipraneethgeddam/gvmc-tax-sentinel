import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageHeader } from "@/components/common/page-header";
import { ChartCard } from "@/components/common/chart-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTheme } from "@/lib/theme-provider";

export const Route = createFileRoute("/_app/settings")({
  head: () => ({
    meta: [
      { title: "Settings | GVMC Early Intervention" },
      {
        name: "description",
        content: "Manage officer profile, theme, notification preferences and AI risk thresholds for GVMC Revenue.",
      },
      { property: "og:title", content: "Settings | GVMC Early Intervention" },
      { property: "og:description", content: "Officer profile, notifications and AI risk threshold configuration." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title="Settings" description="Account, appearance, alerting and system configuration" />

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Profile" description="Officer identity used in audit logs">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" defaultValue="R. Krishna Rao" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Official email</Label>
              <Input id="email" type="email" defaultValue="dc.revenue@gvmc.gov.in" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="designation">Designation</Label>
              <Input id="designation" defaultValue="Deputy Commissioner, Revenue" />
            </div>
            <Button onClick={() => toast.success("Profile updated")}>Save profile</Button>
          </div>
        </ChartCard>

        <ChartCard title="Theme" description="Interface appearance preference">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <p className="text-sm font-medium">Dark mode</p>
              <p className="text-xs text-muted-foreground">Currently using {theme} theme</p>
            </div>
            <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} />
          </div>
        </ChartCard>

        <ChartCard title="Notification Settings" description="Where intervention alerts are delivered">
          <div className="space-y-3">
            {[
              { label: "Critical risk email digest", desc: "Daily 08:00 IST", on: true },
              { label: "SMS campaign completion alerts", desc: "Instant", on: true },
              { label: "Weekly ward performance summary", desc: "Every Monday", on: false },
              { label: "Model retraining notifications", desc: "On completion", on: true },
            ].map((n) => (
              <div key={n.label} className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <p className="text-sm font-medium">{n.label}</p>
                  <p className="text-xs text-muted-foreground">{n.desc}</p>
                </div>
                <Switch defaultChecked={n.on} />
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Risk Thresholds" description="Score cut-offs used to classify assessments">
          <div className="space-y-6">
            {[
              { label: "Critical risk threshold", value: 90 },
              { label: "High risk threshold", value: 70 },
              { label: "Medium risk threshold", value: 40 },
            ].map((t) => (
              <div key={t.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span>{t.label}</span>
                  <span className="tabular-nums text-muted-foreground">{(t.value / 100).toFixed(2)}</span>
                </div>
                <Slider defaultValue={[t.value]} max={100} step={1} />
              </div>
            ))}
            <p className="text-xs text-muted-foreground">
              Threshold changes take effect from the next scoring run. Placeholder — wired to the backend config service.
            </p>
          </div>
        </ChartCard>

        <ChartCard title="System Settings" description="Platform-wide operational parameters" className="lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Scoring frequency</Label>
              <Select defaultValue="daily">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hourly">Hourly</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Default page size</Label>
              <Select defaultValue="12">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="12">12 rows</SelectItem>
                  <SelectItem value="25">25 rows</SelectItem>
                  <SelectItem value="50">50 rows</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>SMS sender ID</Label>
              <Input defaultValue="GVMCRV" />
            </div>
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
