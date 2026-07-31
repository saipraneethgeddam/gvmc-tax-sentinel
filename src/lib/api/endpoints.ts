import { queryOptions } from "@tanstack/react-query";
import { request } from "./client";
import {
  buildSmsMessage,
  explainPrediction,
  getKpis,
  getMonthlySeries,
  getProperties,
  getRiskDistribution,
  getSmsHistory,
  getWardStats,
  getZoneStats,
  type PredictionResult,
  type Property,
} from "@/lib/mock/data";

export const queryKeys = {
  dashboard: ["dashboard"] as const,
  properties: ["properties"] as const,
  property: (id: string) => ["property", id] as const,
  analytics: ["analytics"] as const,
  sms: ["sms-history"] as const,
  reports: ["reports"] as const,
  riskSummary: ["risk-summary"] as const,
};

const STALE = 5 * 60 * 1000;

export const dashboardQuery = () =>
  queryOptions({
    queryKey: queryKeys.dashboard,
    staleTime: STALE,
    queryFn: () =>
      request("/dashboard", () => ({
        kpis: getKpis(),
        monthly: getMonthlySeries(),
        riskDistribution: getRiskDistribution(),
        wards: getWardStats().slice(0, 12),
        zones: getZoneStats(),
      })),
  });

export const propertiesQuery = () =>
  queryOptions({
    queryKey: queryKeys.properties,
    staleTime: STALE,
    queryFn: () => request<Property[]>("/properties?limit=all", () => getProperties()),
  });

export const analyticsQuery = () =>
  queryOptions({
    queryKey: queryKeys.analytics,
    staleTime: STALE,
    queryFn: () =>
      request("/analytics", () => ({
        wards: getWardStats(),
        zones: getZoneStats(),
        monthly: getMonthlySeries(),
        riskDistribution: getRiskDistribution(),
        kpis: getKpis(),
      })),
  });

export const smsHistoryQuery = () =>
  queryOptions({
    queryKey: queryKeys.sms,
    staleTime: STALE,
    queryFn: () => request("/sms-history", () => getSmsHistory()),
  });

export const riskSummaryQuery = () =>
  queryOptions({
    queryKey: queryKeys.riskSummary,
    staleTime: STALE,
    queryFn: () => request("/risk-summary", () => getRiskDistribution()),
  });

export const runPrediction = (property: Property): Promise<PredictionResult> =>
  request<PredictionResult>("/predict", () => explainPrediction(property), {
    method: "POST",
    body: JSON.stringify({ assessment_number: property.assessmentNumber }),
  });

export const sendSms = (properties: Property[]) =>
  request(
    "/bulk-sms",
    () => ({
      queued: properties.length,
      status: "SIMULATED",
      sample: properties[0] ? buildSmsMessage(properties[0]) : "",
    }),
    { method: "POST", body: JSON.stringify({ assessment_numbers: properties.map((p) => p.assessmentNumber) }) },
  );
