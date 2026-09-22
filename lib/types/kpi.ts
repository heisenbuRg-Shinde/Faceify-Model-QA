import type { PassFail } from "./model"

export type { PassFail }

/** Inferred in the UI today from `target` vs `threshold`; not stored on mock KPIs. */
export type KpiDirection = "higher-is-better" | "lower-is-better"

/** Sparkline / last-N-runs series used by the KPI cards. */
export type KpiHistory = number[]

export interface Kpi {
  id: string
  name: string
  description: string
  currentValue: number
  unit: string
  target: number
  threshold: number
  status: PassFail
  history: KpiHistory
  direction?: KpiDirection
}

export interface TrendPoint {
  date: string
  latency: number
  quality: number
  errorRate: number
}
