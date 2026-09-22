import type { Dataset } from "../types/dataset"
import type { KpiDirection } from "../types/kpi"
import type { Model, PassFail } from "../types/model"

export interface QaTestInput {
  modelId: string
  datasetName: string
  testRunId?: string
}

export interface QaInferenceResult {
  sampleCount: number
  successfulSamples: number
  failedSamples: number
  latencyMs: number
  memoryMb: number
  qualityScore: number
  throughputPerSec: number
}

export interface QaKpiResult {
  id: string
  name: string
  value: number
  unit: string
  target: number
  threshold: number
  direction: KpiDirection
  status: PassFail
}

export interface QaModelInfo {
  id: Model["id"]
  name: Model["name"]
  version: Model["version"]
  modelSizeMb: Model["modelSizeMb"]
}

export interface QaDatasetInfo {
  name: Dataset["name"]
}

export interface QaEvaluationResult {
  overallStatus: PassFail
  testRunId?: string
  executedAt: string
  model: QaModelInfo
  dataset: QaDatasetInfo
  inference: QaInferenceResult
  kpis: QaKpiResult[]
}
