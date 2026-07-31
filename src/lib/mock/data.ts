/**
 * Deterministic mock dataset for the GVMC Property Tax Default Early
 * Intervention System. Data is generated lazily (never at module scope) with a
 * seeded PRNG so server and client renders stay identical.
 */

export type RiskCategory = "Critical" | "High" | "Medium" | "Low";
export type PaymentStatus = "Paid" | "Partially Paid" | "Unpaid" | "Overdue";

export interface Property {
  propertyId: string;
  assessmentNumber: string;
  ownerName: string;
  ownerMobile: string;
  address: string;
  ward: string;
  zone: string;
  taxAmount: number;
  outstandingAmount: number;
  dueDate: string;
  lastPaymentDate: string;
  delayDays: number;
  previousLatePayments: number;
  predictionScore: number;
  riskCategory: RiskCategory;
  paymentStatus: PaymentStatus;
}

const FIRST_NAMES = [
  "Ramesh", "Lakshmi", "Venkata", "Srinivas", "Padma", "Anil", "Kavitha", "Suresh",
  "Naveen", "Sarita", "Bhaskar", "Divya", "Gopal", "Sunitha", "Mohan", "Aruna",
  "Prasad", "Vijaya", "Krishna", "Sailaja", "Raju", "Madhavi", "Satish", "Rekha",
];
const LAST_NAMES = [
  "Rao", "Naidu", "Reddy", "Sarma", "Varma", "Prasad", "Kumar", "Chowdary",
  "Murthy", "Patnaik", "Yadav", "Babu", "Sastry", "Raju", "Devi", "Gupta",
];
const LOCALITIES = [
  "Dwaraka Nagar", "MVP Colony", "Gajuwaka", "Madhurawada", "Seethammadhara",
  "Akkayyapalem", "Pendurthi", "Kancharapalem", "Arilova", "Bheemunipatnam",
  "Maddilapalem", "Sagar Nagar", "NAD Junction", "Simhachalam", "Marripalem",
];

export const ZONES = ["Zone I", "Zone II", "Zone III", "Zone IV", "Zone V", "Zone VI", "Zone VII", "Zone VIII"];
export const WARDS = Array.from({ length: 40 }, (_, i) => `Ward ${String(i + 1).padStart(2, "0")}`);
export const RISK_CATEGORIES: RiskCategory[] = ["Critical", "High", "Medium", "Low"];
export const PAYMENT_STATUSES: PaymentStatus[] = ["Paid", "Partially Paid", "Unpaid", "Overdue"];

/** Mulberry32 — small deterministic PRNG. */
function makeRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pick = <T,>(rng: () => number, list: readonly T[]): T => list[Math.floor(rng() * list.length)]!;

export const riskFromScore = (score: number): RiskCategory =>
  score >= 0.9 ? "Critical" : score >= 0.7 ? "High" : score >= 0.4 ? "Medium" : "Low";

export const RISK_STYLES: Record<RiskCategory, string> = {
  Critical: "bg-destructive/10 text-destructive border-destructive/30",
  High: "bg-warning/15 text-warning-foreground border-warning/40 dark:text-warning",
  Medium: "bg-info/10 text-info border-info/30",
  Low: "bg-success/10 text-success border-success/30",
};

const BASE_DATE = Date.UTC(2026, 6, 31);
const isoDay = (offsetDays: number) => new Date(BASE_DATE + offsetDays * 86_400_000).toISOString().slice(0, 10);

function generateProperties(count: number): Property[] {
  const rng = makeRng(20260731);
  const out: Property[] = [];
  for (let i = 0; i < count; i++) {
    const ward = WARDS[i % WARDS.length]!;
    const zone = ZONES[Math.floor((i % WARDS.length) / 5) % ZONES.length]!;
    const taxAmount = Math.round((2500 + rng() * 68000) / 50) * 50;
    const delayDays = Math.max(0, Math.round((rng() ** 2) * 210));
    const previousLatePayments = Math.round(rng() * 9);
    const paidRatio = rng();
    const outstandingAmount =
      paidRatio > 0.72 ? 0 : Math.round((taxAmount * (0.15 + rng() * 0.85)) / 10) * 10;

    const raw =
      0.34 * Math.min(1, delayDays / 180) +
      0.26 * Math.min(1, previousLatePayments / 8) +
      0.24 * Math.min(1, outstandingAmount / Math.max(taxAmount, 1)) +
      0.1 * Math.min(1, taxAmount / 60000) +
      0.06 * rng();
    const predictionScore = Math.min(0.99, Math.max(0.02, Number(raw.toFixed(2))));

    out.push({
      propertyId: `GVMC-P-${String(100000 + i)}`,
      assessmentNumber: `1${String(10000000 + i * 7).slice(0, 8)}`,
      ownerName: `${pick(rng, FIRST_NAMES)} ${pick(rng, LAST_NAMES)}`,
      ownerMobile: `9${Math.floor(100000000 + rng() * 899999999)}`,
      address: `${1 + Math.floor(rng() * 90)}-${1 + Math.floor(rng() * 40)}, ${pick(rng, LOCALITIES)}, Visakhapatnam`,
      ward,
      zone,
      taxAmount,
      outstandingAmount,
      dueDate: isoDay(Math.floor(rng() * 60) - 30),
      lastPaymentDate: isoDay(-(30 + Math.floor(rng() * 500))),
      delayDays,
      previousLatePayments,
      predictionScore,
      riskCategory: riskFromScore(predictionScore),
      paymentStatus:
        outstandingAmount === 0
          ? "Paid"
          : delayDays > 60
            ? "Overdue"
            : outstandingAmount < taxAmount * 0.5
              ? "Partially Paid"
              : "Unpaid",
    });
  }
  return out;
}

let cache: Property[] | null = null;
/** Lazily builds and memoizes the dataset (safe for edge runtimes). */
export const getProperties = (): Property[] => (cache ??= generateProperties(1500));

export interface KpiSnapshot {
  totalProperties: number;
  totalCollection: number;
  outstandingTax: number;
  critical: number;
  high: number;
  medium: number;
  low: number;
  todaysAlerts: number;
  smsSentToday: number;
  collectionEfficiency: number;
}

export function getKpis(): KpiSnapshot {
  const props = getProperties();
  const totalTax = props.reduce((s, p) => s + p.taxAmount, 0);
  const outstanding = props.reduce((s, p) => s + p.outstandingAmount, 0);
  const byRisk = (r: RiskCategory) => props.filter((p) => p.riskCategory === r).length;
  return {
    totalProperties: props.length,
    totalCollection: totalTax - outstanding,
    outstandingTax: outstanding,
    critical: byRisk("Critical"),
    high: byRisk("High"),
    medium: byRisk("Medium"),
    low: byRisk("Low"),
    todaysAlerts: 148,
    smsSentToday: 1263,
    collectionEfficiency: Number((((totalTax - outstanding) / totalTax) * 100).toFixed(1)),
  };
}

const MONTHS = ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];

export interface MonthlyPoint {
  month: string;
  collection: number;
  target: number;
  outstanding: number;
  predictedDefaulters: number;
  actualDefaulters: number;
  efficiency: number;
}

export function getMonthlySeries(): MonthlyPoint[] {
  const rng = makeRng(7788);
  return MONTHS.map((month, i) => {
    const target = 62_00_00_000 + i * 1_80_00_000;
    const collection = Math.round(target * (0.72 + rng() * 0.24));
    return {
      month,
      collection,
      target,
      outstanding: target - collection,
      predictedDefaulters: 900 + Math.round(rng() * 700),
      actualDefaulters: 820 + Math.round(rng() * 640),
      efficiency: Number(((collection / target) * 100).toFixed(1)),
    };
  });
}

export function getRiskDistribution() {
  const k = getKpis();
  return [
    { name: "Critical", value: k.critical, key: "Critical" as RiskCategory },
    { name: "High", value: k.high, key: "High" as RiskCategory },
    { name: "Medium", value: k.medium, key: "Medium" as RiskCategory },
    { name: "Low", value: k.low, key: "Low" as RiskCategory },
  ];
}

export interface GroupStat {
  name: string;
  collection: number;
  outstanding: number;
  properties: number;
  efficiency: number;
  defaulters: number;
}

function groupBy(key: "ward" | "zone"): GroupStat[] {
  const map = new Map<string, GroupStat>();
  for (const p of getProperties()) {
    const name = p[key];
    const g = map.get(name) ?? { name, collection: 0, outstanding: 0, properties: 0, efficiency: 0, defaulters: 0 };
    g.collection += p.taxAmount - p.outstandingAmount;
    g.outstanding += p.outstandingAmount;
    g.properties += 1;
    if (p.riskCategory === "Critical" || p.riskCategory === "High") g.defaulters += 1;
    map.set(name, g);
  }
  return [...map.values()]
    .map((g) => ({ ...g, efficiency: Number(((g.collection / (g.collection + g.outstanding)) * 100).toFixed(1)) }))
    .sort((a, b) => b.collection - a.collection);
}

export const getWardStats = (): GroupStat[] => groupBy("ward");
export const getZoneStats = (): GroupStat[] => groupBy("zone");

export interface SmsRecord {
  id: string;
  assessmentNumber: string;
  ownerName: string;
  mobile: string;
  template: string;
  sentAt: string;
  status: "Delivered" | "Pending" | "Failed";
  riskCategory: RiskCategory;
}

export function getSmsHistory(): SmsRecord[] {
  const rng = makeRng(4242);
  return getProperties()
    .filter((p) => p.riskCategory === "Critical" || p.riskCategory === "High")
    .slice(0, 60)
    .map((p, i) => ({
      id: `SMS-${8000 + i}`,
      assessmentNumber: p.assessmentNumber,
      ownerName: p.ownerName,
      mobile: p.ownerMobile,
      template: p.riskCategory === "Critical" ? "Final Reminder" : "Due Date Reminder",
      sentAt: `${isoDay(-Math.floor(rng() * 14))} ${String(9 + Math.floor(rng() * 9)).padStart(2, "0")}:${String(Math.floor(rng() * 60)).padStart(2, "0")}`,
      status: rng() > 0.88 ? (rng() > 0.5 ? "Failed" : "Pending") : "Delivered",
      riskCategory: p.riskCategory,
    }));
}

export function buildSmsMessage(p: Property) {
  return `GVMC ALERT: Dear ${p.ownerName}, property tax of Rs.${p.outstandingAmount.toLocaleString("en-IN")} for assessment ${p.assessmentNumber} (${p.ward}) is due on ${p.dueDate}. Pay at gvmc.gov.in to avoid penalty. - GVMC Revenue`;
}

export interface PredictionResult {
  assessmentNumber: string;
  predictionScore: number;
  probability: number;
  riskCategory: RiskCategory;
  reasons: string[];
  recommendedAction: string;
}

export function explainPrediction(p: Property): PredictionResult {
  const reasons: string[] = [];
  if (p.delayDays > 60) reasons.push(`Payment delayed by ${p.delayDays} days beyond the due date`);
  if (p.previousLatePayments >= 3) reasons.push(`${p.previousLatePayments} late payments in prior assessment cycles`);
  if (p.outstandingAmount > p.taxAmount * 0.5) reasons.push("Outstanding balance exceeds 50% of annual demand");
  if (p.taxAmount > 45000) reasons.push("High-value assessment with elevated recovery exposure");
  if (!reasons.length) reasons.push("Consistent payment history with negligible outstanding balance");

  const action =
    p.riskCategory === "Critical"
      ? "Assign to ward revenue officer for field visit within 48 hours + final notice SMS"
      : p.riskCategory === "High"
        ? "Schedule automated reminder SMS and follow-up call before due date"
        : p.riskCategory === "Medium"
          ? "Include in monthly bulk reminder campaign"
          : "No intervention required — monitor at next cycle";

  return {
    assessmentNumber: p.assessmentNumber,
    predictionScore: p.predictionScore,
    probability: p.predictionScore,
    riskCategory: p.riskCategory,
    reasons,
    recommendedAction: action,
  };
}
