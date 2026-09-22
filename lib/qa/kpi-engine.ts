import type { KpiDirection } from "../types/kpi"
import type { Model, PassFail } from "../types/model"
import type { QaInferenceResult, QaKpiResult } from "./types"

/**
 * Prototype thresholds aligned with dashboard KPI cards in lib/mock-data.ts.
 * docs/KPI_SPECIFICATIONS.md defines names/units but not numeric limits.
 */
export const PROTOTYPE_KPI_SPECS = {
  latency: {
    id: "kpi-latency",
    name: "Latency",
    unit: "ms",
    target: 250,
    threshold: 400,
    direction: "lower-is-better" as const satisfies KpiDirection,
  },
  memory: {
    id: "kpi-memory",
    name: "Memory Usage",
    unit: "MB",
    target: 500,
    threshold: 768,
    direction: "lower-is-better" as const satisfies KpiDirection,
  },
  modelSize: {
    id: "kpi-model-size",
    name: "Model Size",
    unit: "MB",
    target: 120,
    threshold: 200,
    direction: "lower-is-better" as const satisfies KpiDirection,
  },
  quality: {
    id: "kpi-quality",
    name: "Quality Score",
    unit: "%",
    target: 92,
    threshold: 88,
    direction: "higher-is-better" as const satisfies KpiDirection,
  },
  errorRate: {
    id: "kpi-error-rate",
    name: "Error Rate",
    unit: "%",
    target: 2.0,
    threshold: 5.0,
    direction: "lower-is-better" as const satisfies KpiDirection,
  },
  passRate: {
    id: "kpi-pass-rate",
    name: "Test Pass Rate",
    unit: "%",
    target: 98,
    threshold: 90,
    direction: "higher-is-better" as const satisfies KpiDirection,
  },
} as const

function roundMetric(value: number): number {
  return Math.round(value * 100) / 100
}

function evaluateStatus(value: number, target: number, threshold: number, direction: KpiDirection): PassFail {
  if (direction === "lower-is-better") {
    if (value > threshold) return "fail"
    if (value > target) return "warning"
    return "pass"
  }

  if (value < threshold) return "fail"
  if (value < target) return "warning"
  return "pass"
}

function toKpiResult(
  spec: (typeof PROTOTYPE_KPI_SPECS)[keyof typeof PROTOTYPE_KPI_SPECS],
  value: number,
): QaKpiResult {
  const measured = roundMetric(value)
  return {
    id: spec.id,
    name: spec.name,
    value: measured,
    unit: spec.unit,
    target: spec.target,
    threshold: spec.threshold,
    direction: spec.direction,
    status: evaluateStatus(measured, spec.target, spec.threshold, spec.direction),
  }
}

export function evaluateKpis(inference: QaInferenceResult, model: Model): QaKpiResult[] {
  const errorRate = (inference.failedSamples / inference.sampleCount) * 100
  const passRate = (inference.successfulSamples / inference.sampleCount) * 100

  return [
    toKpiResult(PROTOTYPE_KPI_SPECS.latency, inference.latencyMs),
    toKpiResult(PROTOTYPE_KPI_SPECS.memory, inference.memoryMb),
    toKpiResult(PROTOTYPE_KPI_SPECS.modelSize, model.modelSizeMb),
    // Output Quality is TBD in KPI_SPECIFICATIONS.md; this uses the synthetic qualityScore until real outputs exist.
    toKpiResult(PROTOTYPE_KPI_SPECS.quality, inference.qualityScore),
    toKpiResult(PROTOTYPE_KPI_SPECS.errorRate, errorRate),
    toKpiResult(PROTOTYPE_KPI_SPECS.passRate, passRate),
  ]
}

export function summarizeOverallStatus(kpis: QaKpiResult[]): PassFail {
  if (kpis.some((kpi) => kpi.status === "fail")) return "fail"
  if (kpis.some((kpi) => kpi.status === "warning")) return "warning"
  return "pass"
}
