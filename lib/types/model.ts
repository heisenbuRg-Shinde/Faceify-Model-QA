export type ModelStatus = "production" | "staging" | "archived" | "experimental"

export type PassFail = "pass" | "fail" | "warning"

/**
 * A versioned model registry entry.
 * Each record is one version of a named model (not a database row contract).
 */
export interface Model {
  id: string
  name: string
  version: string
  status: ModelStatus
  description: string
  qualityScore: number
  latencyMs: number
  modelSizeMb: number
  createdDate: string
  lastTestDate: string
}

export interface QualityLatencyPoint {
  model: string
  quality: number
  latency: number
  sizeMb: number
}
