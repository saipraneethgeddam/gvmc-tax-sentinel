import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useDeferredValue, useMemo, useState } from "react";
import { ArrowUpDown, Download, Search, SlidersHorizontal } from "lucide-react";
import { propertiesQuery } from "@/lib/api/endpoints";
import { PageHeader } from "@/components/common/page-header";
import { RiskBadge, StatusBadge } from "@/components/common/status-badges";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { downloadCsv, inr, num, shortDate } from "@/lib/format";
import { PAYMENT_STATUSES, RISK_CATEGORIES, WARDS, ZONES, type Property } from "@/lib/mock/data";

export const Route = createFileRoute("/_app/properties")({
  head: () => ({
    meta: [
      { title: "Property Management | GVMC Early Intervention" },
      {
        name: "description",
        content: "Search, filter and export GVMC property tax assessments with AI default risk scores.",
      },
      { property: "og:title", content: "Property Management | GVMC Early Intervention" },
      { property: "og:description", content: "Assessment register with AI default risk scoring and CSV export." },
    ],
  }),
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(propertiesQuery());
  },
  component: PropertiesPage,
});

type SortKey = keyof Pick<
  Property,
  "taxAmount" | "outstandingAmount" | "delayDays" | "predictionScore" | "previousLatePayments" | "dueDate"
>;

const PAGE_SIZE = 12;

function PropertiesPage() {
  const { data: properties } = useSuspenseQuery(propertiesQuery());
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const [ward, setWard] = useState("all");
  const [zone, setZone] = useState("all");
  const [risk, setRisk] = useState("all");
  const [status, setStatus] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("predictionScore");
  const [sortAsc, setSortAsc] = useState(false);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
    const rows = properties.filter(
      (p) =>
        (ward === "all" || p.ward === ward) &&
        (zone === "all" || p.zone === zone) &&
        (risk === "all" || p.riskCategory === risk) &&
        (status === "all" || p.paymentStatus === status) &&
        (!q ||
          p.ownerName.toLowerCase().includes(q) ||
          p.assessmentNumber.includes(q) ||
          p.propertyId.toLowerCase().includes(q) ||
          p.ownerMobile.includes(q)),
    );
    return [...rows].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
      return sortAsc ? cmp : -cmp;
    });
  }, [properties, deferredSearch, ward, zone, risk, status, sortKey, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const sort = (key: SortKey) => {
    setSortAsc(key === sortKey ? !sortAsc : false);
    setSortKey(key);
  };

  const resetFilters = () => {
    setWard("all");
    setZone("all");
    setRisk("all");
    setStatus("all");
    setSearch("");
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="Property Management"
        description={`${num(filtered.length)} assessments matching current filters`}
        actions={
          <Button variant="outline" onClick={() => downloadCsv("gvmc-properties.csv", filtered as unknown as Record<string, unknown>[])}>
            <Download className="mr-2 size-4" /> Export CSV
          </Button>
        }
      />

      <div className="surface-card mb-4 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by owner, assessment number, property ID or mobile"
              className="pl-8"
            />
          </div>
          <FilterSelect value={ward} onChange={setWard} options={WARDS} placeholder="All wards" />
          <FilterSelect value={zone} onChange={setZone} options={ZONES} placeholder="All zones" />
          <FilterSelect value={risk} onChange={setRisk} options={RISK_CATEGORIES} placeholder="All risk" />
          <FilterSelect value={status} onChange={setStatus} options={PAYMENT_STATUSES} placeholder="All status" />
          <Button variant="ghost" onClick={resetFilters}>
            <SlidersHorizontal className="mr-2 size-4" /> Reset
          </Button>
        </div>
      </div>

      <div className="surface-card overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/60">
                <TableHead className="whitespace-nowrap">Property ID</TableHead>
                <TableHead className="whitespace-nowrap">Assessment No.</TableHead>
                <TableHead className="whitespace-nowrap">Owner</TableHead>
                <TableHead className="whitespace-nowrap">Mobile</TableHead>
                <TableHead className="whitespace-nowrap">Ward</TableHead>
                <TableHead className="whitespace-nowrap">Zone</TableHead>
                <SortHead label="Tax Amount" active={sortKey === "taxAmount"} asc={sortAsc} onClick={() => sort("taxAmount")} />
                <SortHead
                  label="Outstanding"
                  active={sortKey === "outstandingAmount"}
                  asc={sortAsc}
                  onClick={() => sort("outstandingAmount")}
                />
                <SortHead label="Due Date" active={sortKey === "dueDate"} asc={sortAsc} onClick={() => sort("dueDate")} />
                <TableHead className="whitespace-nowrap">Last Payment</TableHead>
                <SortHead label="Delay Days" active={sortKey === "delayDays"} asc={sortAsc} onClick={() => sort("delayDays")} />
                <SortHead
                  label="Prev. Late"
                  active={sortKey === "previousLatePayments"}
                  asc={sortAsc}
                  onClick={() => sort("previousLatePayments")}
                />
                <SortHead
                  label="Score"
                  active={sortKey === "predictionScore"}
                  asc={sortAsc}
                  onClick={() => sort("predictionScore")}
                />
                <TableHead className="whitespace-nowrap">Risk</TableHead>
                <TableHead className="whitespace-nowrap">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((p) => (
                <TableRow key={p.propertyId} className="text-sm">
                  <TableCell className="whitespace-nowrap font-medium">{p.propertyId}</TableCell>
                  <TableCell className="whitespace-nowrap tabular-nums">{p.assessmentNumber}</TableCell>
                  <TableCell className="whitespace-nowrap">{p.ownerName}</TableCell>
                  <TableCell className="whitespace-nowrap tabular-nums">{p.ownerMobile}</TableCell>
                  <TableCell className="whitespace-nowrap">{p.ward}</TableCell>
                  <TableCell className="whitespace-nowrap">{p.zone}</TableCell>
                  <TableCell className="whitespace-nowrap tabular-nums">{inr(p.taxAmount)}</TableCell>
                  <TableCell className="whitespace-nowrap tabular-nums">{inr(p.outstandingAmount)}</TableCell>
                  <TableCell className="whitespace-nowrap">{shortDate(p.dueDate)}</TableCell>
                  <TableCell className="whitespace-nowrap">{shortDate(p.lastPaymentDate)}</TableCell>
                  <TableCell className="tabular-nums">{p.delayDays}</TableCell>
                  <TableCell className="tabular-nums">{p.previousLatePayments}</TableCell>
                  <TableCell className="tabular-nums font-medium">{p.predictionScore.toFixed(2)}</TableCell>
                  <TableCell>
                    <RiskBadge risk={p.riskCategory} />
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={p.paymentStatus} />
                  </TableCell>
                </TableRow>
              ))}
              {!rows.length && (
                <TableRow>
                  <TableCell colSpan={15} className="py-10 text-center text-sm text-muted-foreground">
                    No assessments match the selected filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 text-sm">
          <p className="text-muted-foreground">
            Page {current} of {totalPages} · {num(filtered.length)} records
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled={current === 1} onClick={() => setPage(current - 1)}>
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled={current === totalPages} onClick={() => setPage(current + 1)}>
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterSelect({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
  placeholder: string;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-[150px]">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="max-h-72">
        <SelectItem value="all">{placeholder}</SelectItem>
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function SortHead({ label, active, asc, onClick }: { label: string; active: boolean; asc: boolean; onClick: () => void }) {
  return (
    <TableHead className="whitespace-nowrap">
      <button onClick={onClick} className="inline-flex items-center gap-1 hover:text-foreground">
        {label}
        <ArrowUpDown className={`size-3 ${active ? "text-primary" : "text-muted-foreground/60"} ${active && asc ? "rotate-180" : ""}`} />
      </button>
    </TableHead>
  );
}
