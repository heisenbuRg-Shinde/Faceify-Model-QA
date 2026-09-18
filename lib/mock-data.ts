// PROTOTYPE / SAMPLE DATA ONLY.
// All values in this file are synthetic placeholders for UI demonstration.
// None of this data represents real Facefiy models, patients, or test results.

export type ModelStatus = "production" | "staging" | "archived" | "experimental"
export type PassFail = "pass" | "fail" | "warning"

export interface ModelRecord {
  id: string
  name: string
  version: string
  status: ModelStatus
  createdDate: string
  lastTestDate: string
  modelSizeMb: number
  latencyMs: number
  qualityScore: number
  description: string
}

export const models: ModelRecord[] = [
  {
    id: "mdl-001",
    name: "Acne Assessment",
    version: "v1.0",
    status: "production",
    createdDate: "2025-03-12",
    lastTestDate: "2026-09-10",
    modelSizeMb: 148.2,
    latencyMs: 312,
    qualityScore: 91.4,
    description: "Baseline facial acne severity classifier.",
  },
  {
    id: "mdl-002",
    name: "Acne Assessment",
    version: "v1.1",
    status: "staging",
    createdDate: "2025-11-02",
    lastTestDate: "2026-09-15",
    modelSizeMb: 152.7,
    latencyMs: 298,
    qualityScore: 93.8,
    description: "Refined acne severity model with expanded training set.",
  },
  {
    id: "mdl-003",
    name: "Acne Assessment",
    version: "INT8 Prototype",
    status: "experimental",
    createdDate: "2026-06-20",
    lastTestDate: "2026-09-16",
    modelSizeMb: 41.3,
    latencyMs: 104,
    qualityScore: 90.1,
    description: "INT8-quantized variant optimized for edge deployment.",
  },
  {
    id: "mdl-004",
    name: "Skin Texture Analysis",
    version: "v2.3",
    status: "production",
    createdDate: "2024-08-04",
    lastTestDate: "2026-09-08",
    modelSizeMb: 203.5,
    latencyMs: 402,
    qualityScore: 88.7,
    description: "Pore, wrinkle, and texture uniformity scoring.",
  },
  {
    id: "mdl-005",
    name: "Skin Texture Analysis",
    version: "v2.4-beta",
    status: "staging",
    createdDate: "2026-05-18",
    lastTestDate: "2026-09-14",
    modelSizeMb: 189.9,
    latencyMs: 355,
    qualityScore: 90.2,
    description: "Beta revision with improved wrinkle boundary detection.",
  },
  {
    id: "mdl-006",
    name: "Redness Detection",
    version: "v1.4",
    status: "production",
    createdDate: "2024-11-30",
    lastTestDate: "2026-09-11",
    modelSizeMb: 96.8,
    latencyMs: 187,
    qualityScore: 94.6,
    description: "Erythema and inflammation region segmentation.",
  },
  {
    id: "mdl-007",
    name: "Redness Detection",
    version: "FP16 Prototype",
    status: "experimental",
    createdDate: "2026-07-02",
    lastTestDate: "2026-09-13",
    modelSizeMb: 51.2,
    latencyMs: 121,
    qualityScore: 93.9,
    description: "Half-precision variant for reduced memory footprint.",
  },
  {
    id: "mdl-008",
    name: "Facial Symmetry Mapping",
    version: "v0.9",
    status: "archived",
    createdDate: "2024-02-14",
    lastTestDate: "2025-01-20",
    modelSizeMb: 118.4,
    latencyMs: 276,
    qualityScore: 82.3,
    description: "Deprecated symmetry landmark model, superseded by v1.",
  },
]

export const activeModel = models[1]

export interface KpiRecord {
  id: string
  name: string
  description: string
  currentValue: number
  target: number
  threshold: number
  unit: string
  status: PassFail
  history: number[]
}

export const kpis: KpiRecord[] = [
  {
    id: "kpi-latency",
    name: "Latency",
    description: "End-to-end inference time per image on reference hardware.",
    currentValue: 298,
    target: 250,
    threshold: 400,
    unit: "ms",
    status: "warning",
    history: [340, 335, 322, 318, 305, 300, 298],
  },
  {
    id: "kpi-memory",
    name: "Memory Usage",
    description: "Peak RSS memory consumption during inference.",
    currentValue: 612,
    target: 500,
    threshold: 768,
    unit: "MB",
    status: "warning",
    history: [660, 648, 635, 628, 620, 615, 612],
  },
  {
    id: "kpi-model-size",
    name: "Model Size",
    description: "Serialized model artifact size on disk.",
    currentValue: 152.7,
    target: 120,
    threshold: 200,
    unit: "MB",
    status: "pass",
    history: [168, 164, 160, 158, 155, 153, 152.7],
  },
  {
    id: "kpi-quality",
    name: "Quality Score",
    description: "Composite accuracy score across the validation benchmark suite.",
    currentValue: 93.8,
    target: 92,
    threshold: 88,
    unit: "%",
    status: "pass",
    history: [89.1, 90.4, 91.2, 91.8, 92.6, 93.1, 93.8],
  },
  {
    id: "kpi-error-rate",
    name: "Error Rate",
    description: "Percentage of validation samples exceeding acceptable error margin.",
    currentValue: 2.1,
    target: 2.0,
    threshold: 5.0,
    unit: "%",
    status: "pass",
    history: [4.2, 3.8, 3.3, 2.9, 2.6, 2.3, 2.1],
  },
  {
    id: "kpi-pass-rate",
    name: "Test Pass Rate",
    description: "Share of automated QA test cases passing on the latest build.",
    currentValue: 96.4,
    target: 98,
    threshold: 90,
    unit: "%",
    status: "warning",
    history: [90.2, 91.8, 93.5, 94.7, 95.3, 95.9, 96.4],
  },
]

export interface TestRun {
  id: string
  model: string
  version: string
  dataset: string
  date: string
  durationMin: number
  quality: number
  latencyMs: number
  status: PassFail
  notes: string
  metrics: { name: string; value: string }[]
}

export const testRuns: TestRun[] = [
  {
    id: "TR-1042",
    model: "Acne Assessment",
    version: "v1.1",
    dataset: "Holdout-Clinical-B",
    date: "2026-09-15",
    durationMin: 34,
    quality: 93.8,
    latencyMs: 298,
    status: "pass",
    notes: "All regression checks passed. Slight latency regression vs previous build.",
    metrics: [
      { name: "Precision", value: "0.941" },
      { name: "Recall", value: "0.928" },
      { name: "F1 Score", value: "0.934" },
      { name: "Samples Evaluated", value: "4,820" },
    ],
  },
  {
    id: "TR-1041",
    model: "Acne Assessment",
    version: "INT8 Prototype",
    dataset: "Holdout-Clinical-B",
    date: "2026-09-16",
    durationMin: 19,
    quality: 90.1,
    latencyMs: 104,
    status: "pass",
    notes: "Quantization-aware evaluation. Quality within 2pt margin of FP32 baseline.",
    metrics: [
      { name: "Precision", value: "0.905" },
      { name: "Recall", value: "0.897" },
      { name: "F1 Score", value: "0.901" },
      { name: "Samples Evaluated", value: "4,820" },
    ],
  },
  {
    id: "TR-1040",
    model: "Skin Texture Analysis",
    version: "v2.4-beta",
    dataset: "Synthetic-Diverse-A",
    date: "2026-09-14",
    durationMin: 41,
    quality: 90.2,
    latencyMs: 355,
    status: "warning",
    notes: "Passed core metrics; texture boundary edge cases flagged for review.",
    metrics: [
      { name: "Precision", value: "0.898" },
      { name: "Recall", value: "0.884" },
      { name: "F1 Score", value: "0.891" },
      { name: "Samples Evaluated", value: "3,610" },
    ],
  },
  {
    id: "TR-1039",
    model: "Redness Detection",
    version: "FP16 Prototype",
    dataset: "Holdout-Clinical-A",
    date: "2026-09-13",
    durationMin: 22,
    quality: 93.9,
    latencyMs: 121,
    status: "pass",
    notes: "Half-precision conversion validated. No measurable quality loss.",
    metrics: [
      { name: "Precision", value: "0.947" },
      { name: "Recall", value: "0.936" },
      { name: "F1 Score", value: "0.941" },
      { name: "Samples Evaluated", value: "2,955" },
    ],
  },
  {
    id: "TR-1038",
    model: "Redness Detection",
    version: "v1.4",
    dataset: "Holdout-Clinical-A",
    date: "2026-09-11",
    durationMin: 28,
    quality: 94.6,
    latencyMs: 187,
    status: "pass",
    notes: "Stable production build. No regressions detected.",
    metrics: [
      { name: "Precision", value: "0.951" },
      { name: "Recall", value: "0.943" },
      { name: "F1 Score", value: "0.947" },
      { name: "Samples Evaluated", value: "2,955" },
    ],
  },
  {
    id: "TR-1037",
    model: "Skin Texture Analysis",
    version: "v2.3",
    dataset: "Synthetic-Diverse-A",
    date: "2026-09-08",
    durationMin: 39,
    quality: 88.7,
    latencyMs: 402,
    status: "warning",
    notes: "Latency above target threshold under high-resolution input batch.",
    metrics: [
      { name: "Precision", value: "0.884" },
      { name: "Recall", value: "0.871" },
      { name: "F1 Score", value: "0.877" },
      { name: "Samples Evaluated", value: "3,610" },
    ],
  },
  {
    id: "TR-1036",
    model: "Acne Assessment",
    version: "v1.0",
    dataset: "Holdout-Clinical-B",
    date: "2026-09-10",
    durationMin: 33,
    quality: 91.4,
    latencyMs: 312,
    status: "pass",
    notes: "Baseline reference run for comparison against v1.1.",
    metrics: [
      { name: "Precision", value: "0.918" },
      { name: "Recall", value: "0.906" },
      { name: "F1 Score", value: "0.912" },
      { name: "Samples Evaluated", value: "4,820" },
    ],
  },
  {
    id: "TR-1035",
    model: "Facial Symmetry Mapping",
    version: "v0.9",
    dataset: "Archive-Legacy-Set",
    date: "2025-01-20",
    durationMin: 30,
    quality: 82.3,
    latencyMs: 276,
    status: "fail",
    notes: "Failed minimum quality threshold. Model archived pending redesign.",
    metrics: [
      { name: "Precision", value: "0.831" },
      { name: "Recall", value: "0.809" },
      { name: "F1 Score", value: "0.820" },
      { name: "Samples Evaluated", value: "2,140" },
    ],
  },
]

export interface Experiment {
  id: string
  name: string
  model: string
  technique: string
  dataset: string
  qualityResult: number
  latencyMs: number
  memoryMb: number
  modelSizeMb: number
  status: PassFail
}

export const experiments: Experiment[] = [
  {
    id: "EXP-201",
    name: "INT8 Post-Training Quantization",
    model: "Acne Assessment v1.1",
    technique: "Post-training quantization (INT8)",
    dataset: "Holdout-Clinical-B",
    qualityResult: 90.1,
    latencyMs: 104,
    memoryMb: 210,
    modelSizeMb: 41.3,
    status: "pass",
  },
  {
    id: "EXP-198",
    name: "FP16 Mixed Precision",
    model: "Redness Detection v1.4",
    technique: "Mixed precision (FP16)",
    dataset: "Holdout-Clinical-A",
    qualityResult: 93.9,
    latencyMs: 121,
    memoryMb: 268,
    modelSizeMb: 51.2,
    status: "pass",
  },
  {
    id: "EXP-195",
    name: "Structured Pruning 30%",
    model: "Skin Texture Analysis v2.3",
    technique: "Structured channel pruning",
    dataset: "Synthetic-Diverse-A",
    qualityResult: 85.9,
    latencyMs: 289,
    memoryMb: 512,
    modelSizeMb: 142.1,
    status: "warning",
  },
  {
    id: "EXP-190",
    name: "Knowledge Distillation - Student v1",
    model: "Acne Assessment v1.0",
    technique: "Knowledge distillation",
    dataset: "Holdout-Clinical-B",
    qualityResult: 87.2,
    latencyMs: 168,
    memoryMb: 340,
    modelSizeMb: 78.6,
    status: "warning",
  },
  {
    id: "EXP-184",
    name: "Layer Fusion + ONNX Runtime",
    model: "Redness Detection v1.4",
    technique: "Operator fusion + runtime optimization",
    dataset: "Holdout-Clinical-A",
    qualityResult: 94.5,
    latencyMs: 143,
    memoryMb: 305,
    modelSizeMb: 96.8,
    status: "pass",
  },
  {
    id: "EXP-179",
    name: "Aggressive INT4 Quantization",
    model: "Skin Texture Analysis v2.3",
    technique: "Post-training quantization (INT4)",
    dataset: "Synthetic-Diverse-A",
    qualityResult: 76.4,
    latencyMs: 88,
    memoryMb: 148,
    modelSizeMb: 24.9,
    status: "fail",
  },
]

export interface TrendPoint {
  date: string
  latency: number
  quality: number
  errorRate: number
}

export const performanceTrend: TrendPoint[] = [
  { date: "Jun 01", latency: 340, quality: 89.1, errorRate: 4.2 },
  { date: "Jun 15", latency: 335, quality: 90.4, errorRate: 3.8 },
  { date: "Jul 01", latency: 322, quality: 91.2, errorRate: 3.3 },
  { date: "Jul 15", latency: 318, quality: 91.8, errorRate: 2.9 },
  { date: "Aug 01", latency: 305, quality: 92.6, errorRate: 2.6 },
  { date: "Aug 15", latency: 300, quality: 93.1, errorRate: 2.3 },
  { date: "Sep 01", latency: 298, quality: 93.8, errorRate: 2.1 },
]

export interface QualityLatencyPoint {
  model: string
  quality: number
  latency: number
  sizeMb: number
}

export const qualityVsLatency: QualityLatencyPoint[] = models.map((m) => ({
  model: `${m.name} ${m.version}`,
  quality: m.qualityScore,
  latency: m.latencyMs,
  sizeMb: m.modelSizeMb,
}))

export interface ComparisonReport {
  id: string
  title: string
  baseline: { name: string; version: string }
  optimized: { name: string; version: string }
  quality: { baseline: number; optimized: number }
  latency: { baseline: number; optimized: number }
  memory: { baseline: number; optimized: number }
  modelSize: { baseline: number; optimized: number }
  overallStatus: PassFail
}

export const reports: ComparisonReport[] = [
  {
    id: "RPT-01",
    title: "Acne Assessment: Baseline vs INT8 Prototype",
    baseline: { name: "Acne Assessment", version: "v1.0" },
    optimized: { name: "Acne Assessment", version: "INT8 Prototype" },
    quality: { baseline: 91.4, optimized: 90.1 },
    latency: { baseline: 312, optimized: 104 },
    memory: { baseline: 420, optimized: 210 },
    modelSize: { baseline: 148.2, optimized: 41.3 },
    overallStatus: "pass",
  },
  {
    id: "RPT-02",
    title: "Redness Detection: v1.4 vs FP16 Prototype",
    baseline: { name: "Redness Detection", version: "v1.4" },
    optimized: { name: "Redness Detection", version: "FP16 Prototype" },
    quality: { baseline: 94.6, optimized: 93.9 },
    latency: { baseline: 187, optimized: 121 },
    memory: { baseline: 380, optimized: 268 },
    modelSize: { baseline: 96.8, optimized: 51.2 },
    overallStatus: "pass",
  },
  {
    id: "RPT-03",
    title: "Skin Texture Analysis: v2.3 vs INT4 Prototype",
    baseline: { name: "Skin Texture Analysis", version: "v2.3" },
    optimized: { name: "Skin Texture Analysis", version: "INT4 Prototype" },
    quality: { baseline: 88.7, optimized: 76.4 },
    latency: { baseline: 402, optimized: 88 },
    memory: { baseline: 540, optimized: 148 },
    modelSize: { baseline: 203.5, optimized: 24.9 },
    overallStatus: "fail",
  },
]

export function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}
