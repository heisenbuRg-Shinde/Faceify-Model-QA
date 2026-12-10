
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/page-header"

interface BackendInfo {
  service: string
  version: string
  device: string
  supported_task: string
  pytorch_installed: boolean
  onnxruntime_installed: boolean
  debug_mode: boolean
}

async function getBackendInfo(): Promise<BackendInfo | null> {
  try {
    const response = await fetch(
      `${process.env.FACEFIY_API_URL || "http://localhost:8000"}/api/v1/system/info`,
      { cache: "no-store" }
    )

    if (!response.ok) return null

    return await response.json()
  } catch {
    return null
  }
}

export default async function SettingsPage() {
  const backend = await getBackendInfo()

  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        eyebrow="CONFIGURATION"
        title="Workspace"
        accent="settings."
        description="Workspace configuration and platform preferences."
      />

      <div className="rounded-lg border border-border bg-card px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium">Backend connection</p>
          <Badge variant="outline">
            {backend ? "Connected" : "Disconnected"}
          </Badge>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {backend
            ? "Live system information retrieved successfully from the FastAPI backend."
            : "Unable to reach the FastAPI backend. Start the backend and refresh this page."}
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Platform configuration</CardTitle>
          <CardDescription>
            Configuration areas planned for the platform.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="divide-y divide-border/60">
            {[
              {
                title: "Workspace",
                description: "Workspace name and general platform preferences.",
              },
              {
                title: "Evaluation defaults",
                description: "Default datasets and evaluation configuration.",
              },
              {
                title: "Quality thresholds",
                description: "Pass and warning thresholds for model evaluation.",
              },
              {
                title: "Notifications",
                description: "Alerts for failed runs and KPI threshold breaches.",
              },
            ].map((section) => (
              <div
                key={section.title}
                className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
              >
                <div>
                  <p className="text-sm font-medium">{section.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {section.description}
                  </p>
                </div>
                <Badge variant="outline">Not connected</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Live backend information</CardTitle>
          <CardDescription>
            Runtime information retrieved directly from FastAPI.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {backend ? (
            <div className="grid gap-5 sm:grid-cols-2">
              <InfoItem label="Service" value={backend.service} />
              <InfoItem label="Version" value={backend.version} />
              <InfoItem label="Execution device" value={backend.device.toUpperCase()} />
              <InfoItem label="Supported task" value={backend.supported_task} />
              <InfoItem
                label="PyTorch"
                value={backend.pytorch_installed ? "Installed" : "Not installed"}
              />
              <InfoItem
                label="ONNX Runtime"
                value={backend.onnxruntime_installed ? "Installed" : "Not installed"}
              />
              <InfoItem
                label="Debug mode"
                value={backend.debug_mode ? "Enabled" : "Disabled"}
              />
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Backend information is unavailable.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Frontend information</CardTitle>
          <CardDescription>
            Current application environment.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoItem label="Application" value="Facefiy Model QA" />
            <InfoItem label="Environment" value="Development" />
            <InfoItem label="Frontend" value="Next.js" />
            <InfoItem label="Backend" value="FastAPI" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function InfoItem({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-medium">{value}</p>
    </div>
  )
}
