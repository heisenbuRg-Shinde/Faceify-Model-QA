import type { PassFail } from "./model"

export interface Experiment {
  id: string
  name: string
  /** Optional until mock data is migrated; UI currently uses `model` as a display label. */
  modelId?: string
  model: string
  technique: string
  dataset: string
  qualityResult: number
  latencyMs: number
  memoryMb: number
  modelSizeMb: number
  status: PassFail
}
