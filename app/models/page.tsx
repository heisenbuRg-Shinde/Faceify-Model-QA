
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/page-header"

interface RegisteredModel {
  id: string
  name: string
  version: string
  description: string
  task: string
  format: string
  file_name: string
  file_size_bytes: number
  created_at: string
}

interface ModelListResponse {
  total: number
  models: RegisteredModel[]
}

async function getModels(): Promise<ModelListResponse | null> {
  try {
    const response = await fetch(
      `${process.env.FACEFIY_API_URL || "http://localhost:8000"}/api/v1/models`,
      { cache: "no-store" }
    )

    if (!response.ok) return null

    return await response.json()
  } catch {
    return null
  }
}

function formatDate(date: string) {
  return new Date(date).toLocaleString()
}

export default async function ModelsPage() {
  const data = await getModels()

  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        eyebrow="REGISTRY · BACKEND METADATA"
        title="Browse registered"
        accent="models."
        description="Browse registered model metadata from the backend."
      />

      <div className="rounded-lg border border-border bg-card px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium">Model registry connection</p>
          <Badge variant="outline">
            {data ? "Connected" : "Unavailable"}
          </Badge>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {data
            ? "Models are retrieved directly from the FastAPI registry."
            : "Unable to retrieve models. Check that the backend is running."}
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Model registry</CardTitle>
          <CardDescription>
            {data ? `${data.total} registered model(s)` : "Registry unavailable"}
          </CardDescription>
        </CardHeader>

        <CardContent>
          {!data ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Could not load model registry.
            </p>
          ) : data.models.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No models registered yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="px-3 py-3 font-medium">Model</th>
                    <th className="px-3 py-3 font-medium">Version</th>
                    <th className="px-3 py-3 font-medium">Task</th>
                    <th className="px-3 py-3 font-medium">Format</th>
                    <th className="px-3 py-3 font-medium">File size</th>
                    <th className="px-3 py-3 font-medium">Registered</th>
                    <th className="px-3 py-3 font-medium">Record type</th>
                  </tr>
                </thead>

                <tbody>
                  {data.models.map((model) => (
                    <tr
                      key={model.id}
                      className="border-b border-border/60 transition-colors hover:bg-muted/30 last:border-0"
                    >
                      <td className="px-3 py-3">
                        <p className="font-medium">{model.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {model.file_name}
                        </p>
                      </td>
                      <td className="px-3 py-3 text-muted-foreground">
                        {model.version}
                      </td>
                      <td className="px-3 py-3 text-muted-foreground">
                        {model.task}
                      </td>
                      <td className="px-3 py-3">
                        <Badge variant="outline">{model.format.toUpperCase()}</Badge>
                      </td>
                      <td className="px-3 py-3 text-muted-foreground">
                        {(model.file_size_bytes / (1024 * 1024)).toFixed(2)} MB
                      </td>
                      <td className="px-3 py-3 text-muted-foreground">
                        {formatDate(model.created_at)}
                      </td>
                      <td className="px-3 py-3">
                        <Badge variant="outline">Backend</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
