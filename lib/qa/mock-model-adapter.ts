import type { Model } from "../types/model"
import type { ModelAdapter } from "./model-adapter"
import type { QaInferenceResult, QaTestInput } from "./types"

export const MOCK_SAMPLE_COUNT = 100
export const MOCK_SUCCESSFUL_SAMPLES = 97
export const MOCK_FAILED_SAMPLES = 3
export const MOCK_MEMORY_MB = 512

export class MockModelAdapter implements ModelAdapter {
  constructor(private readonly model: Model) {}

  async infer(_input: QaTestInput): Promise<QaInferenceResult> {
    const latencyMs = this.model.latencyMs

    return {
      sampleCount: MOCK_SAMPLE_COUNT,
      successfulSamples: MOCK_SUCCESSFUL_SAMPLES,
      failedSamples: MOCK_FAILED_SAMPLES,
      latencyMs,
      memoryMb: MOCK_MEMORY_MB,
      qualityScore: this.model.qualityScore,
      throughputPerSec: 1000 / latencyMs,
    }
  }
}
