import { PageHeader } from "@/components/page-header"
import {
  ModelCompareWorkspace,
  type RegisteredModel,
} from "@/components/model-compare-workspace"

async function getModels(apiBaseUrl: string): Promise<RegisteredModel[]> {
  try {
    const response = await fetch(`${apiBaseUrl}/api/v1/models`, {
      cache: "no-store",
    })
    if (!response.ok) return []
    const data = await response.json()
    return Array.isArray(data.models) ? data.models : []
  } catch {
    return []
  }
}

export default async function ComparePage() {
  const apiBaseUrl = process.env.FACEFIY_API_URL || "http://localhost:8000"
  const models = await getModels(apiBaseUrl)

  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        eyebrow="MODEL COMPARISON"
        title="Compare outputs"
        accent="side by side."
        description="Upload an original model, select a compressed model, and compare their outputs side by side."
      />
      <ModelCompareWorkspace
        initialModels={models}
        apiBaseUrl={process.env.NEXT_PUBLIC_FACEFIY_API_URL || "http://localhost:8000"}
      />
    </div>
  )
}
