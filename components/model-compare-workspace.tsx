"use client"

import * as React from "react"
import {
  ArrowRightIcon,
  CheckCircle2Icon,
  GitCompareArrowsIcon,
  ImageIcon,
  Loader2Icon,
  Minimize2Icon,
  UploadIcon,
  XCircleIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export interface RegisteredModel {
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

interface PredictionItem {
  label: string
  confidence: number
  class_index?: number
}

interface InferenceResult {
  modelId: string
  modelName: string
  latencyMs: number
  predictions: PredictionItem[]
  raw?: unknown
}

interface ModelCompareWorkspaceProps {
  initialModels: RegisteredModel[]
  apiBaseUrl: string
}

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return "0 B"
  const units = ["B", "KB", "MB", "GB"]
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)
  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${units[i]}`
}

export function ModelCompareWorkspace({
  initialModels,
  apiBaseUrl,
}: ModelCompareWorkspaceProps) {
  const [models, setModels] = React.useState<RegisteredModel[]>(initialModels)
  const [baselineId, setBaselineId] = React.useState<string>(initialModels[0]?.id ?? "")
  const [compressedId, setCompressedId] = React.useState<string>(
    initialModels[1]?.id ?? initialModels[0]?.id ?? ""
  )

  // Upload original model state
  const [uploadFile, setUploadFile] = React.useState<File | null>(null)
  const [uploadName, setUploadName] = React.useState("")
  const [uploadVersion, setUploadVersion] = React.useState("1.0.0")
  const [isUploading, setIsUploading] = React.useState(false)
  const [uploadStatus, setUploadStatus] = React.useState<string | null>(null)

  // Compression trigger state
  const [isCompressing, setIsCompressing] = React.useState(false)
  const [compressStatus, setCompressStatus] = React.useState<string | null>(null)

  // Image input & comparison state
  const [imageFile, setImageFile] = React.useState<File | null>(null)
  const [imagePreviewUrl, setImagePreviewUrl] = React.useState<string | null>(null)
  const [isComparing, setIsComparing] = React.useState(false)
  const [compareError, setCompareError] = React.useState<string | null>(null)
  const [baselineResult, setBaselineResult] = React.useState<InferenceResult | null>(null)
  const [compressedResult, setCompressedResult] = React.useState<InferenceResult | null>(null)

  const baselineModel = models.find((m) => m.id === baselineId)
  const compressedModel = models.find((m) => m.id === compressedId)

  React.useEffect(() => {
    return () => {
      if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl)
    }
  }, [imagePreviewUrl])

  async function refreshModels() {
    try {
      const res = await fetch(`${apiBaseUrl}/api/v1/models`, { cache: "no-store" })
      if (!res.ok) return
      const data = await res.json()
      if (Array.isArray(data.models)) {
        setModels(data.models)
      }
    } catch {
      // Keep existing models on transient network error
    }
  }

  async function handleUploadModel(e: React.FormEvent) {
    e.preventDefault()
    if (!uploadFile) return
    setIsUploading(true)
    setUploadStatus(null)

    try {
      const formData = new FormData()
      formData.append("file", uploadFile)
      formData.append("name", uploadName.trim() || uploadFile.name.replace(/\.[^/.]+$/, ""))
      formData.append("version", uploadVersion.trim() || "1.0.0")
      formData.append("task", "image_classification")
      formData.append("format", "onnx")

      const res = await fetch(`${apiBaseUrl}/api/v1/models/upload`, {
        method: "POST",
        body: formData,
      })

      if (!res.ok) {
        const errText = await res.text()
        throw new Error(errText || `Upload failed (${res.status})`)
      }

      const created: RegisteredModel = await res.json()
      await refreshModels()
      setBaselineId(created.id)
      setUploadFile(null)
      setUploadName("")
      setUploadStatus(`Uploaded "${created.name}" (${formatBytes(created.file_size_bytes)}).`)
    } catch (err) {
      setUploadStatus(err instanceof Error ? err.message : "Failed to upload model.")
    } finally {
      setIsUploading(false)
    }
  }

  async function handleCompressBaseline() {
    if (!baselineId) return
    setIsCompressing(true)
    setCompressStatus(null)

    try {
      const res = await fetch(`${apiBaseUrl}/api/v1/models/${baselineId}/compress`, {
        method: "POST",
      })
      if (res.status === 404 || res.status === 405) {
        setCompressStatus(
          "Compression endpoint (/api/v1/models/{id}/compress) is not wired in the backend yet. Select an existing compressed model or wire Phase 1."
        )
        return
      }
      if (!res.ok) {
        const errText = await res.text()
        throw new Error(errText || `Compression failed (${res.status})`)
      }
      const compressed: RegisteredModel = await res.json()
      await refreshModels()
      setCompressedId(compressed.id)
      setCompressStatus(`Compressed model "${compressed.name}" created.`)
    } catch (err) {
      setCompressStatus(err instanceof Error ? err.message : "Compression failed.")
    } finally {
      setIsCompressing(false)
    }
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null
    if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl)
    setImageFile(file)
    setImagePreviewUrl(file ? URL.createObjectURL(file) : null)
    setBaselineResult(null)
    setCompressedResult(null)
    setCompareError(null)
  }

  async function runSingleInference(model: RegisteredModel, file: File): Promise<InferenceResult> {
    const formData = new FormData()
    formData.append("file", file)

    const start = performance.now()
    const res = await fetch(`${apiBaseUrl}/api/v1/models/${model.id}/predict`, {
      method: "POST",
      body: formData,
    })
    const elapsed = performance.now() - start

    if (!res.ok) {
      const errText = await res.text()
      throw new Error(`${model.name}: ${errText || `HTTP ${res.status}`}`)
    }

    const data = await res.json()
    const predictions: PredictionItem[] = Array.isArray(data.predictions)
      ? data.predictions
      : []

    return {
      modelId: model.id,
      modelName: model.name,
      latencyMs: typeof data.latency_ms === "number" ? data.latency_ms : Math.round(elapsed),
      predictions,
      raw: data,
    }
  }

  async function handleRunComparison() {
    if (!baselineModel || !compressedModel || !imageFile) return
    setIsComparing(true)
    setCompareError(null)

    try {
      const [baseRes, compRes] = await Promise.all([
        runSingleInference(baselineModel, imageFile),
        runSingleInference(compressedModel, imageFile),
      ])
      setBaselineResult(baseRes)
      setCompressedResult(compRes)
    } catch (err) {
      setCompareError(err instanceof Error ? err.message : "Comparison failed.")
    } finally {
      setIsComparing(false)
    }
  }

  // Computed comparison metrics
  const baseTop1 = baselineResult?.predictions[0]
  const compTop1 = compressedResult?.predictions[0]
  const top1Match =
    baseTop1 && compTop1 ? baseTop1.label === compTop1.label : null
  const confidenceDelta =
    baseTop1 && compTop1 ? (compTop1.confidence - baseTop1.confidence) * 100 : null
  const sizeReductionPct =
    baselineModel &&
    compressedModel &&
    baselineModel.file_size_bytes > 0 &&
    compressedModel.file_size_bytes > 0
      ? ((baselineModel.file_size_bytes - compressedModel.file_size_bytes) /
          baselineModel.file_size_bytes) *
        100
      : null
  const latencySpeedup =
    baselineResult && compressedResult && compressedResult.latencyMs > 0
      ? baselineResult.latencyMs / compressedResult.latencyMs
      : null

  return (
    <div className="flex flex-col gap-6">
      {/* Step 1: Upload Original Model & Select Models */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <UploadIcon className="size-4 text-primary" />
              Upload Original Model
            </CardTitle>
            <CardDescription>
              Upload an ONNX model to the backend registry to use as your baseline.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUploadModel} className="flex flex-col gap-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="model-name">Model Name</Label>
                  <Input
                    id="model-name"
                    placeholder="e.g. resnet18-baseline"
                    value={uploadName}
                    onChange={(e) => setUploadName(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="model-version">Version</Label>
                  <Input
                    id="model-version"
                    placeholder="1.0.0"
                    value={uploadVersion}
                    onChange={(e) => setUploadVersion(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="model-file">ONNX Model File (.onnx)</Label>
                <Input
                  id="model-file"
                  type="file"
                  accept=".onnx"
                  onChange={(e) => setUploadFile(e.target.files?.[0] ?? null)}
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <Button type="submit" disabled={!uploadFile || isUploading}>
                  {isUploading ? (
                    <>
                      <Loader2Icon className="mr-2 size-4 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <UploadIcon className="mr-2 size-4" />
                      Upload Baseline Model
                    </>
                  )}
                </Button>
                {uploadStatus && (
                  <p className="text-xs text-muted-foreground">{uploadStatus}</p>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <GitCompareArrowsIcon className="size-4 text-primary" />
              Select Models to Compare
            </CardTitle>
            <CardDescription>
              Choose the original (baseline) model and the compressed model.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="baseline-select">Original (Baseline) Model</Label>
              <select
                id="baseline-select"
                value={baselineId}
                onChange={(e) => setBaselineId(e.target.value)}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {models.length === 0 && <option value="">No models registered</option>}
                {models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} (v{m.version}) — {formatBytes(m.file_size_bytes)}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="compressed-select">Compressed Model</Label>
              <select
                id="compressed-select"
                value={compressedId}
                onChange={(e) => setCompressedId(e.target.value)}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {models.length === 0 && <option value="">No models registered</option>}
                {models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} (v{m.version}) — {formatBytes(m.file_size_bytes)}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!baselineId || isCompressing}
                onClick={handleCompressBaseline}
              >
                {isCompressing ? (
                  <Loader2Icon className="mr-2 size-3.5 animate-spin" />
                ) : (
                  <Minimize2Icon className="mr-2 size-3.5" strokeWidth={1.75} />
                )}
                Compress Baseline (INT8)
              </Button>
              {compressStatus && (
                <p className="text-xs text-muted-foreground">{compressStatus}</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Step 2: Test Input & Run Comparison */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ImageIcon className="size-4 text-primary" />
            Test Input &amp; Run Comparison
          </CardTitle>
          <CardDescription>
            Upload an image to run inference on both models and compare their outputs.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="max-w-xs"
            />
            {imagePreviewUrl && (
              <img
                src={imagePreviewUrl}
                alt="Test input preview"
                className="size-14 rounded-md border border-border object-cover"
              />
            )}
          </div>

          <Button
            onClick={handleRunComparison}
            disabled={!baselineModel || !compressedModel || !imageFile || isComparing}
          >
            {isComparing ? (
              <>
                <Loader2Icon className="mr-2 size-4 animate-spin" />
                Running Both Models...
              </>
            ) : (
              <>
                Run Comparison
                <ArrowRightIcon className="ml-2 size-4" />
              </>
            )}
          </Button>
        </CardContent>
        {compareError && (
          <CardContent className="pt-0">
            <div className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {compareError}
            </div>
          </CardContent>
        )}
      </Card>

      {/* Step 3: Comparison Summary Metrics */}
      {baselineResult && compressedResult && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Top-1 Agreement</CardDescription>
                <CardTitle className="flex items-center gap-2 text-xl">
                  {top1Match ? (
                    <>
                      <CheckCircle2Icon className="size-5 text-emerald-500" />
                      <span>Match</span>
                    </>
                  ) : (
                    <>
                      <XCircleIcon className="size-5 text-destructive" />
                      <span>Mismatch</span>
                    </>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                {baseTop1?.label ?? "—"} vs {compTop1?.label ?? "—"}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Confidence Delta (Top-1)</CardDescription>
                <CardTitle className="text-xl">
                  {confidenceDelta !== null
                    ? `${confidenceDelta >= 0 ? "+" : ""}${confidenceDelta.toFixed(2)}%`
                    : "—"}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Compressed minus original confidence
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Latency Comparison</CardDescription>
                <CardTitle className="text-xl">
                  {latencySpeedup !== null ? `${latencySpeedup.toFixed(2)}x` : "—"}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                {baselineResult.latencyMs} ms → {compressedResult.latencyMs} ms
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Model Size Reduction</CardDescription>
                <CardTitle className="text-xl">
                  {sizeReductionPct !== null ? `${sizeReductionPct.toFixed(1)}%` : "—"}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                {formatBytes(baselineModel?.file_size_bytes ?? 0)} →{" "}
                {formatBytes(compressedModel?.file_size_bytes ?? 0)}
              </CardContent>
            </Card>
          </div>

          {/* Step 4: Side-by-Side Output Predictions */}
          <div className="grid gap-6 lg:grid-cols-2">
            {[
              { title: "Original (Baseline) Output", result: baselineResult, badge: "Baseline" },
              { title: "Compressed Model Output", result: compressedResult, badge: "Compressed" },
            ].map(({ title, result, badge }) => (
              <Card key={title}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base">{title}</CardTitle>
                    <Badge variant="secondary">{badge}</Badge>
                  </div>
                  <CardDescription>
                    {result.modelName} • {result.latencyMs} ms
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  {result.predictions.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No predictions returned.</p>
                  ) : (
                    result.predictions.map((pred, idx) => {
                      const pct = Math.max(0, Math.min(100, pred.confidence * 100))
                      return (
                        <div key={`${pred.label}-${idx}`} className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-medium">
                              {idx + 1}. {pred.label}
                            </span>
                            <span className="tabular-nums text-muted-foreground">
                              {pct.toFixed(2)}%
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full bg-primary transition-all"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      )
                    })
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
