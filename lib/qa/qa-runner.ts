import type { Model } from "../types/model"
import type { ModelAdapter } from "./model-adapter"
import { evaluateKpis, summarizeOverallStatus } from "./kpi-engine"
import type { QaEvaluationResult, QaTestInput } from "./types"

export async function runQaEvaluation(
  input: QaTestInput,
  adapter: ModelAdapter,
  model: Model,
): Promise<QaEvaluationResult> {
  const inference = await adapter.infer(input)
  const kpis = evaluateKpis(inference, model)

  return {
    overallStatus: summarizeOverallStatus(kpis),
    testRunId: input.testRunId,
    executedAt: new Date().toISOString(),
    model: {
      id: model.id,
      name: model.name,
      version: model.version,
      modelSizeMb: model.modelSizeMb,
    },
    dataset: {
      name: input.datasetName,
    },
    inference,
    kpis,
  }
}
