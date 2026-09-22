import { models } from "../mock-data"
import { MockModelAdapter } from "./mock-model-adapter"
import { runQaEvaluation } from "./qa-runner"
import type { QaEvaluationResult } from "./types"

const DEMO_MODEL_ID = "mdl-002"
const DEMO_DATASET_NAME = "Holdout-Clinical-B"
const DEMO_TEST_RUN_ID = "QA-DEMO-001"

export async function runQaDemo(): Promise<QaEvaluationResult> {
  const model = models.find((entry) => entry.id === DEMO_MODEL_ID)

  if (!model) {
    throw new Error(`Demo model ${DEMO_MODEL_ID} was not found in mock data.`)
  }

  const result = await runQaEvaluation(
    {
      modelId: model.id,
      datasetName: DEMO_DATASET_NAME,
      testRunId: DEMO_TEST_RUN_ID,
    },
    new MockModelAdapter(model),
    model,
  )

  console.log("[qa-demo]", JSON.stringify(result, null, 2))
  return result
}
