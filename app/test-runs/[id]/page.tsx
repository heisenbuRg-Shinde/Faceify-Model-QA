import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Alert,
  AlertTitle,
  AlertDescription,
} from "@/components/ui/alert"
import { PassFailBadge } from "@/components/status-badge"

import {
  models,
  testRuns,
  formatDate,
} from "@/lib/mock-data"

import { MockModelAdapter } from "@/lib/qa/mock-model-adapter"
import { runQaEvaluation } from "@/lib/qa/qa-runner"
import { getQaResult } from "@/lib/qa/run-store"

import type { Model } from "@/lib/types/model"
import type { TestRun } from "@/lib/types/test-run"
import type { QaEvaluationResult } from "@/lib/qa/types"

export default async function TestRunDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const storedQaResult = getQaResult(id)

  let run: TestRun
  let model: Model
  let qaResult: QaEvaluationResult

  if (storedQaResult) {
    const foundModel = models.find(
      (entry) => entry.id === storedQaResult.model.id,
    )

    if (!foundModel) {
      return notFound()
    }

    model = foundModel

    run = {
      id,
      model: storedQaResult.model.name,
      version: storedQaResult.model.version,
      dataset: storedQaResult.dataset.name,
      date: storedQaResult.executedAt,
      durationMin: 0,
      quality: storedQaResult.inference.qualityScore,
      latencyMs: storedQaResult.inference.latencyMs,
      status: storedQaResult.overallStatus,
      notes:
        "Prototype QA evaluation generated from the selected model and dataset.",
      metrics: storedQaResult.kpis.map((kpi) => ({
        name: kpi.name,
        value: `${kpi.value} ${kpi.unit}`,
      })),
    }

    qaResult = storedQaResult
  } else {
    const existingRun = testRuns.find(
      (entry) => entry.id === id,
    )

    if (!existingRun) {
      return notFound()
    }

    run = existingRun

    const foundModel = models.find(
      (entry) =>
        entry.name === run.model &&
        entry.version === run.version,
    )

    if (!foundModel) {
      return notFound()
    }

    model = foundModel

    qaResult = await runQaEvaluation(
      {
        modelId: model.id,
        datasetName: run.dataset,
        testRunId: run.id,
      },
      new MockModelAdapter(model),
      model,
    )
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          nativeButton={false}
          render={
            <Link
              href="/test-runs"
              aria-label="Back to test runs"
            />
          }
        >
          <ArrowLeftIcon />
        </Button>

        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            {run.id}
          </h2>

          <p className="text-sm text-muted-foreground">
            {run.model} {run.version} &middot; {run.dataset} &middot;{" "}
            {formatDate(run.date)}
          </p>
        </div>

        <PassFailBadge
          status={qaResult.overallStatus}
          className="ml-auto"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <MetricCard
          label="Quality Score"
          value={`${qaResult.inference.qualityScore}%`}
        />

        <MetricCard
          label="Latency"
          value={`${qaResult.inference.latencyMs} ms`}
        />

        <MetricCard
          label="Duration"
          value={`${run.durationMin} min`}
        />

        <MetricCard
          label="Dataset"
          value={qaResult.dataset.name}
        />
      </div>

      <Alert>
        <AlertTitle>QA Engine Result</AlertTitle>

        <AlertDescription>
          Deterministic prototype evaluation completed for{" "}
          {model.name} {model.version}.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>QA Evaluation</CardTitle>

          <CardDescription>
            KPI measurements calculated by the QA engine
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {qaResult.kpis.map((kpi) => (
              <div
                key={kpi.id}
                className="rounded-md border border-border/70 bg-muted/20 p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-muted-foreground">
                    {kpi.name}
                  </p>

                  <PassFailBadge status={kpi.status} />
                </div>

                <p className="mt-2 text-lg font-semibold tabular-nums">
                  {kpi.value} {kpi.unit}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Target: {kpi.target} {kpi.unit}
                </p>

                <p className="text-xs text-muted-foreground">
                  Threshold: {kpi.threshold} {kpi.unit}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Inference Summary</CardTitle>

          <CardDescription>
            Synthetic deterministic inference results
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <MetricCard
              label="Samples"
              value={String(
                qaResult.inference.sampleCount,
              )}
            />

            <MetricCard
              label="Successful"
              value={String(
                qaResult.inference.successfulSamples,
              )}
            />

            <MetricCard
              label="Failed"
              value={String(
                qaResult.inference.failedSamples,
              )}
            />

            <MetricCard
              label="Throughput"
              value={`${qaResult.inference.throughputPerSec.toFixed(
                2,
              )} / sec`}
            />

            <MetricCard
              label="Memory"
              value={`${qaResult.inference.memoryMb} MB`}
            />

            <MetricCard
              label="Model Size"
              value={`${model.modelSizeMb} MB`}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Run Information</CardTitle>

          <CardDescription>
            Information stored for this prototype evaluation
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {run.metrics.map((metric) => (
              <div
                key={metric.name}
                className="rounded-md border border-border/70 bg-muted/20 p-3"
              >
                <p className="text-xs text-muted-foreground">
                  {metric.name}
                </p>

                <p className="mt-1 text-lg font-semibold tabular-nums">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Alert>
        <AlertTitle>Run Notes</AlertTitle>

        <AlertDescription>
          {run.notes}
        </AlertDescription>
      </Alert>
    </div>
  )
}

function MetricCard({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <Card size="sm">
      <CardHeader>
        <CardDescription>{label}</CardDescription>

        <CardTitle className="text-lg font-semibold tabular-nums">
          {value}
        </CardTitle>
      </CardHeader>
    </Card>
  )
}