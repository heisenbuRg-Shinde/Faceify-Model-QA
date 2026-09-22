import type { PassFail } from "./model"

export interface TestRunMetric {
  name: string
  value: string
}

export interface TestRun {
  id: string
  /** Optional until mock data is migrated; UI currently keys off `model` + `version`. */
  modelId?: string
  model: string
  version: string
  dataset: string
  date: string
  durationMin: number
  quality: number
  latencyMs: number
  status: PassFail
  notes: string
  metrics: TestRunMetric[]
}
