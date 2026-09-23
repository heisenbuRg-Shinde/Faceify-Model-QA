import type { Dataset } from "./types/dataset"

export const datasets: Dataset[] = [
  {
    id: "ds-001",
    name: "Holdout-Clinical-A",
    description: "Synthetic holdout dataset for prototype QA evaluation.",
    sampleCount: 2500,
  },
  {
    id: "ds-002",
    name: "Holdout-Clinical-B",
    description: "Synthetic holdout dataset for prototype QA evaluation.",
    sampleCount: 4820,
  },
  {
    id: "ds-003",
    name: "Synthetic-Diverse-A",
    description: "Synthetic diverse dataset for prototype robustness testing.",
    sampleCount: 3000,
  },
]