import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { CheckCircle2, MessageSquare, Send, Siren, Users } from "lucide-react";
import { toast } from "sonner";
import { propertiesQuery, sendSms, smsHistoryQuery } from "@/lib/api/endpoints";
import { PageHeader } from "@/components/common/page-header";
import { ChartCard } from "@/components/common/chart-card";
import { KpiCard } from "@/components/common/kpi-card";
import { RiskBadge, StatusBadge } from "@/components/common/status-badges";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { buildSmsMessage, type Property } from "@/lib/mock/data";
import { inr, num } from "@/lib/format";

export const Route = createFileRoute("/_app/sms")({
  head: () => ({
    meta: [
      { title: "SMS Notifications | GVMC Early Intervention" },
      {
        name: "description",
        content: "Bulk reminder campaigns, message previews and delivery history for GVMC property tax defaulters.",
      },
      { property: "og:title", content: "SMS Notifications | GVMC Early Intervention" },
      { property: "og:description", content: "Reminder campaigns and delivery history for at-risk assessments." },
    ],
  }),
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(propertiesQuery());
    context.queryClient.ensureQueryData(smsHistoryQuery());
  },
  component: SmsPage,
});

function SmsPage() {
  const { data: properties } = useSuspenseQuery(propertiesQuery());
  const { data: history } = useSuspenseQuery(smsHistoryQuery());
  const [selected, setSelected] = useState<Property | null>(null);
  const [sending, setSending] = useState(false);

  const critical = useMemo(() => properties.filter((p) => p.riskCategory === "Critical").slice(0, 20), [properties]);
  const high = useMemo(() => properties.filter((p) => p.riskCategory === "High").slice(0, 20), [properties]);
  const preview = selected ?? critical[0] ?? high[0] ?? null;

  const dispatch = async (list: Property[], label: string) => {
    setSending(true);
    const res = await sendSms(list);
    setSending(false);
    toast.success(`${label} queued`, { description: `${res.queued} messages accepted by the SMS gateway (simulated).` });
  };

  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="SMS Notifications"
        description="Automated reminder interventions for high and critical risk assessments"
        actions={
          <Button onClick={() => dispatch([...critical, ...high], "Bulk campaign")} disabled={sending}>
            <Send className="mr-2 size-4" /> Send bulk SMS
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Critical Recipients" value={num(critical.length)} icon={Siren} tone="danger" />
        <KpiCard label="High Risk Recipients" value={num(high.length)} icon={Users} tone="warning" />
        <KpiCard label="Sent Today" value="1,263" change={18.2} icon={MessageSquare} tone="info" />
        <KpiCard label="Delivery Rate" value="97.4%" change={0.8} icon={CheckCircle2} tone="success" />
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-3">
        <ChartCard title="Recipient Lists" description="Select a recipient to preview the message" className="xl:col-span-2">
          <Tabs defaultValue="critical">
            <TabsList>
              <TabsTrigger value="critical">Critical Risk</TabsTrigger>
              <TabsTrigger value="high">High Risk</TabsTrigger>
            </TabsList>
            {[
              { key: "critical", list: critical },
              { key: "high", list: high },
            ].map(({ key, list }) => (
              <TabsContent key={key} value={key} className="mt-3">
                <div className="max-h-[420px] overflow-auto rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/60">
                        <TableHead>Assessment</TableHead>
                        <TableHead>Owner</TableHead>
                        <TableHead>Mobile</TableHead>
                        <TableHead>Outstanding</TableHead>
                        <TableHead>Risk</TableHead>
                        <TableHead />
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {list.map((p) => (
                        <TableRow key={p.propertyId} className="text-sm">
                          <TableCell className="tabular-nums">{p.assessmentNumber}</TableCell>
                          <TableCell className="whitespace-nowrap">{p.ownerName}</TableCell>
                          <TableCell className="tabular-nums">{p.ownerMobile}</TableCell>
                          <TableCell className="tabular-nums">{inr(p.outstandingAmount)}</TableCell>
                          <TableCell>
                            <RiskBadge risk={p.riskCategory} />
                          </TableCell>
                          <TableCell className="text-right">
                            <Button size="sm" variant="ghost" onClick={() => setSelected(p)}>
                              Preview
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </ChartCard>

        <ChartCard title="SMS Preview" description="DLT-approved template GVMC-PT-REM-02">
          {preview ? (
            <div className="space-y-3">
              <Textarea readOnly value={buildSmsMessage(preview)} className="min-h-[160px] resize-none text-sm" />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{buildSmsMessage(preview).length} characters</span>
                <span>Sender ID: GVMCRV</span>
              </div>
              <Button className="w-full" onClick={() => dispatch([preview], "Single SMS")} disabled={sending}>
                <Send className="mr-2 size-4" /> Send to {preview.ownerMobile}
              </Button>
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-muted-foreground">No recipients available.</p>
          )}
        </ChartCard>
      </div>

      <ChartCard title="SMS History" description="Delivery log for the last 14 days" className="mt-4">
        <div className="max-h-[460px] overflow-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/60">
                <TableHead>ID</TableHead>
                <TableHead>Assessment</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Mobile</TableHead>
                <TableHead>Template</TableHead>
                <TableHead>Sent at</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.map((s) => (
                <TableRow key={s.id} className="text-sm">
                  <TableCell className="font-medium">{s.id}</TableCell>
                  <TableCell className="tabular-nums">{s.assessmentNumber}</TableCell>
                  <TableCell className="whitespace-nowrap">{s.ownerName}</TableCell>
                  <TableCell className="tabular-nums">{s.mobile}</TableCell>
                  <TableCell className="whitespace-nowrap">{s.template}</TableCell>
                  <TableCell className="whitespace-nowrap tabular-nums">{s.sentAt}</TableCell>
                  <TableCell>
                    <StatusBadge status={s.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </ChartCard>
    </div>
  );
}
