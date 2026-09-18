import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { PassFailBadge } from "@/components/status-badge"
import { testRuns, formatDate } from "@/lib/mock-data"

export default async function TestRunDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const run = testRuns.find((r) => r.id === id)

  if (!run) {
    notFound()
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          nativeButton={false}
          render={<Link href="/test-runs" aria-label="Back to test runs" />}
        >
          <ArrowLeftIcon />
        </Button>
        <div>
          <h2 className="text-xl font-semibold tracking-tight">{run.id}</h2>
          <p className="text-sm text-muted-foreground">
            {run.model} {run.version} &middot; {run.dataset} &middot; {formatDate(run.date)}
          </p>
        </div>
        <PassFailBadge status={run.status} className="ml-auto" />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <MetricCard label="Quality Score" value={`${run.quality}%`} />
        <MetricCard label="Latency" value={`${run.latencyMs} ms`} />
        <MetricCard label="Duration" value={`${run.durationMin} min`} />
        <MetricCard label="Dataset" value={run.dataset} />
      </div>

      <Alert>
        <AlertTitle>Run Notes</AlertTitle>
        <AlertDescription>{run.notes}</AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>Evaluation Metrics</CardTitle>
          <CardDescription>Detailed metrics captured for this run</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {run.metrics.map((metric) => (
              <div key={metric.name} className="rounded-md border border-border/70 bg-muted/20 p-3">
                <p className="text-xs text-muted-foreground">{metric.name}</p>
                <p className="mt-1 text-lg font-semibold tabular-nums">{metric.value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <Card size="sm">
      <CardHeader>
        <CardDescription>{label}</CardDescription>
        <CardTitle className="text-lg font-semibold tabular-nums">{value}</CardTitle>
      </CardHeader>
    </Card>
  )
}
