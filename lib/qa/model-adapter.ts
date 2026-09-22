import type { QaInferenceResult, QaTestInput } from "./types"

export interface ModelAdapter {
  infer(input: QaTestInput): Promise<QaInferenceResult>
}
