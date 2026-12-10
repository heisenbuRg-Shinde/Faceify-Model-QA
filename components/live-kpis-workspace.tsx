"use client"

import * as React from "react"
import {
  ActivityIcon,
  GaugeIcon,
  HardDriveIcon,
  Loader2Icon,
  PlayIcon,
  ShieldCheckIcon,
  ZapIcon,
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
import { Label } from "@/components/ui/label"
import type { RegisteredModel } from "@/components/model-compare-workspace"

interface BenchmarkModelStats {
  id: string
  name: string
  latency_ms: number
  p95_latency_ms: number
  throughput_ips: number
  model_size_mb: number
}

interface BenchmarkResponse {
  runs: number
  baseline: BenchmarkModelStats
  compressed: BenchmarkModelStats
  comparison: {
    speedup: number
    size_reduction_pct: number
    top1_agreement_pct: number
    cosine_similarity_pct: number
    peak_traced_memory_mb: number
  }
}

interface LiveKpisWorkspaceProps {
  models: RegisteredModel[]
  apiBaseUrl: string
}

export function LiveKpisWorkspace({ models, apiBaseUrl }: LiveKpisWorkspaceProps) {
  const defaultBaseline =
    models.find((m) => !m.name.toLowerCase().includes("int8") && m.file_size_bytes > 0) ??
    models[0]
  const defaultCompressed =
    models.find((m) => m.name.toLowerCase().includes("int8")) ??
    models[1] ??
    models[0]

  const [baselineId, setBaselineId] = React.useState(defaultBaseline?.id ?? "")
  const [compressedId, setCompressedId] = React.useState(defaultCompressed?.id ?? "")
  const [isRunning, setIsRunning] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [result, setResult] = React.useState<BenchmarkResponse | null>(null)

  async function runBenchmark() {
    if (!baselineId || !compressedId) return
    setIsRunning(true)
    setError(null)
    try {
      const url = `${apiBaseUrl}/api/v1/models/benchmark?baseline_id=${encodeURIComponent(
        baselineId
      )}&compressed_id=${encodeURIComponent(compressedId)}&runs=10`
      const res = await fetch(url, { method: "POST" })
      if (!res.ok) {
        const text = await res.text()
        throw new Error(text || `Benchmark failed (${res.status})`)
      }
      const data: BenchmarkResponse = await res.json()
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to run KPI benchmark.")
    } finally {
      setIsRunning(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <div>
              <CardTitle className="text-base">Live Model KPI Benchmark</CardTitle>
              <CardDescription>
                Measure real latency, throughput, model size, memory, and output similarity
                directly from your original and compressed ONNX models.
              </CardDescription>
            </div>
            <Badge variant="secondary">Live ONNX Runtime</Badge>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="kpi-baseline">Original (Baseline) Model</Label>
              <select
                id="kpi-baseline"
                value={baselineId}
                onChange={(e) => setBaselineId(e.target.value)}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs"
              >
                {models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} (v{m.version})
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="kpi-compressed">Compressed Model</Label>
              <select
                id="kpi-compressed"
                value={compressedId}
                onChange={(e) => setCompressedId(e.target.value)}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs"
              >
                {models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} (v{m.version})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={runBenchmark}
              disabled={!baselineId || !compressedId || isRunning}
            >
              {isRunning ? (
                <>
                  <Loader2Icon className="mr-2 size-4 animate-spin" />
                  Benchmarking (10 runs)...
                </>
              ) : (
                <>
                  <PlayIcon className="mr-2 size-4" />
                  Measure Real KPIs
                </>
              )}
            </Button>
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>
        </CardContent>
      </Card>

      {result && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <GaugeIcon className="size-4" />
                Mean Latency (ms)
              </CardDescription>
              <CardTitle className="text-2xl">
                {result.baseline.latency_ms} ms → {result.compressed.latency_ms} ms
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Speedup: {result.comparison.speedup}x • P95: {result.baseline.p95_latency_ms} ms →{" "}
              {result.compressed.p95_latency_ms} ms
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <ZapIcon className="size-4" />
                Throughput (img/sec)
              </CardDescription>
              <CardTitle className="text-2xl">
                {result.baseline.throughput_ips} → {result.compressed.throughput_ips} img/s
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Measured over {result.runs} CPU inference runs
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <HardDriveIcon className="size-4" />
                Model Size (MB)
              </CardDescription>
              <CardTitle className="text-2xl">
                {result.baseline.model_size_mb} MB → {result.compressed.model_size_mb} MB
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Size reduction: {result.comparison.size_reduction_pct}%
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <ShieldCheckIcon className="size-4" />
                Output Cosine Similarity
              </CardDescription>
              <CardTitle className="text-2xl">
                {result.comparison.cosine_similarity_pct}%
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Mean logit similarity between original &amp; compressed outputs
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <ActivityIcon className="size-4" />
                Top-1 Agreement
              </CardDescription>
              <CardTitle className="text-2xl">
                {result.comparison.top1_agreement_pct}%
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Identical top-1 class predictions across {result.runs} runs
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5">
                <ActivityIcon className="size-4" />
                Peak Traced Memory
              </CardDescription>
              <CardTitle className="text-2xl">
                {result.comparison.peak_traced_memory_mb} MB
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Python/ONNX inference allocation peak during benchmark
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
