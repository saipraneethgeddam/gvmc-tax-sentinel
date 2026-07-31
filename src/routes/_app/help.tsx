import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, LifeBuoy, Mail, Phone } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { ChartCard } from "@/components/common/chart-card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/help")({
  head: () => ({
    meta: [
      { title: "Help & Support | GVMC Early Intervention" },
      {
        name: "description",
        content: "FAQs, support contacts and documentation for the GVMC property tax early intervention platform.",
      },
      { property: "og:title", content: "Help & Support | GVMC Early Intervention" },
      { property: "og:description", content: "FAQs and support channels for GVMC Revenue officers." },
    ],
  }),
  component: HelpPage,
});

const FAQS = [
  {
    q: "How is the default risk score calculated?",
    a: "A Random Forest Classifier scores each assessment using outstanding amount, delay days, previous late payments, annual tax demand, ward, zone and years of payment history. The output probability is mapped to Critical (≥0.90), High (0.70–0.89), Medium (0.40–0.69) and Low (<0.40) bands.",
  },
  {
    q: "How often are predictions refreshed?",
    a: "The scoring job runs nightly at 01:00 IST against the latest payment ledger. Officers can also trigger an on-demand prediction for a single assessment from the AI Predictions page.",
  },
  {
    q: "Who can send bulk SMS reminders?",
    a: "Only officers with the Revenue Supervisor role or above. Every dispatch is written to the audit log with the officer ID, recipient count and template used.",
  },
  {
    q: "Can I export the assessment register?",
    a: "Yes. The Property Management page exports the currently filtered result set to CSV. Reports can be exported as CSV or a signed PDF.",
  },
  {
    q: "What happens after an assessment is flagged Critical?",
    a: "It enters the intervention queue, a final-notice SMS is scheduled and the ward revenue officer is assigned a field visit within 48 hours.",
  },
];

function HelpPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title="Help & Support" description="Guidance for GVMC Revenue officers using the platform" />

      <div className="grid gap-4 lg:grid-cols-3">
        <ChartCard title="Frequently Asked Questions" description="Common queries from ward and zone officers" className="lg:col-span-2">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-sm">{f.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ChartCard>

        <div className="space-y-4">
          <ChartCard title="Contact Support" description="GVMC IT Cell · Mon–Sat, 09:00–18:00 IST">
            <div className="space-y-3 text-sm">
              <p className="flex items-center gap-2">
                <Phone className="size-4 text-primary" /> 0891-256 5555
              </p>
              <p className="flex items-center gap-2">
                <Mail className="size-4 text-primary" /> itcell@gvmc.gov.in
              </p>
              <p className="flex items-center gap-2">
                <LifeBuoy className="size-4 text-primary" /> Helpdesk ticket SLA: 4 hours
              </p>
            </div>
          </ChartCard>

          <ChartCard title="Documentation" description="Reference material (placeholder)">
            <div className="space-y-2 text-sm">
              {["Officer user manual (PDF)", "AI model card & fairness notes", "REST API reference", "Data protection policy"].map((d) => (
                <button
                  key={d}
                  onClick={() => toast.info("Documentation portal coming soon")}
                  className="flex w-full items-center gap-2 rounded-lg border p-2.5 text-left transition-colors hover:bg-muted"
                >
                  <BookOpen className="size-4 text-muted-foreground" /> {d}
                </button>
              ))}
            </div>
          </ChartCard>
        </div>
      </div>

      <ChartCard title="Raise a Support Request" description="Routed to the GVMC IT Cell helpdesk" className="mt-4">
        <form
          className="grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Support request submitted", { description: "Ticket reference GVMC-HD-48213" });
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input id="subject" required placeholder="Unable to export ward report" maxLength={120} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact">Contact number</Label>
            <Input id="contact" required placeholder="9xxxxxxxxx" maxLength={10} />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="details">Details</Label>
            <Textarea id="details" required placeholder="Describe the issue…" maxLength={1000} className="min-h-28" />
          </div>
          <div>
            <Button type="submit">Submit request</Button>
          </div>
        </form>
      </ChartCard>
    </div>
  );
}
