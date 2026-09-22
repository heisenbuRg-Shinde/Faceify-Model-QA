import type { PassFail } from "./model"

export interface ReportModelRef {
  name: string
  version: string
}

export interface ReportMetricPair {
  baseline: number
  optimized: number
}

export interface Report {
  id: string
  title: string
  baseline: ReportModelRef
  optimized: ReportModelRef
  quality: ReportMetricPair
  latency: ReportMetricPair
  memory: ReportMetricPair
  modelSize: ReportMetricPair
  overallStatus: PassFail
}
