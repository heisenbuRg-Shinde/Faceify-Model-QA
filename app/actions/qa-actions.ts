"use server"

import { models } from "@/lib/mock-data"
import { datasets } from "@/lib/dataset-registry"
import { MockModelAdapter } from "@/lib/qa/mock-model-adapter"
import { runQaEvaluation } from "@/lib/qa/qa-runner"
import { saveQaResult } from "@/lib/qa/run-store"

export async function runEvaluation(
  modelId: string,
  datasetId: string,
) {
  const model = models.find((item) => item.id === modelId)
  const dataset = datasets.find((item) => item.id === datasetId)

  if (!model) {
    throw new Error("Selected model was not found.")
  }

  if (!dataset) {
    throw new Error("Selected dataset was not found.")
  }

  const testRunId = `TR-${Date.now().toString(36).toUpperCase()}`

  const adapter = new MockModelAdapter(model)

  const result = await runQaEvaluation(
    {
      modelId: model.id,
      datasetName: dataset.name,
      testRunId,
    },
    adapter,
    model,
  )

  saveQaResult(testRunId, result)

  return {
    testRunId,
    result,
  }
}