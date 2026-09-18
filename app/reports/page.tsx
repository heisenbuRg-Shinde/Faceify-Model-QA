import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { PassFailBadge } from "@/components/status-badge"
import { reports } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

function pctChange(baseline: number, optimized: number) {
  const change = ((optimized - baseline) / baseline) * 100
  return change
}

function ChangeStat({ label, baseline, optimized, unit, lowerIsBetter }: { label: string; baseline: number; optimized: number; unit: string; lowerIsBetter: boolean }) {
  const change = pctChange(baseline, optimized)
  const isImprovement = lowerIsBetter ? change < 0 : change > 0

  return (
    <div className="flex flex-col gap-1 rounded-lg border p-3">
      <span className="text-xs text-muted-foreground">{label}</span>
      <div className="flex items-baseline gap-2">
        <span className="text-sm text-muted-foreground line-through">
          {baseline}
          {unit}
        </span>
        <span className="text-base font-semibold tabular-nums">
          {optimized}
          {unit}
        </span>
      </div>
      <span className={cn("text-xs font-medium tabular-nums", isImprovement ? "text-success" : "text-destructive")}>
        {change > 0 ? "+" : ""}
        {change.toFixed(1)}%
      </span>
    </div>
  )
}

export default function ReportsPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold">Reports</h2>
        <p className="text-sm text-muted-foreground">Baseline vs. optimized model comparison reports</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {reports.map((report) => (
          <Card key={report.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <CardTitle className="text-base">{report.title}</CardTitle>
                  <CardDescription>
                    {report.baseline.name} {report.baseline.version} &rarr; {report.optimized.version}
                  </CardDescription>
                </div>
                <PassFailBadge status={report.overallStatus} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <ChangeStat label="Quality" baseline={report.quality.baseline} optimized={report.quality.optimized} unit="%" lowerIsBetter={false} />
                <ChangeStat label="Latency" baseline={report.latency.baseline} optimized={report.latency.optimized} unit="ms" lowerIsBetter />
                <ChangeStat label="Memory" baseline={report.memory.baseline} optimized={report.memory.optimized} unit="MB" lowerIsBetter />
                <ChangeStat label="Model Size" baseline={report.modelSize.baseline} optimized={report.modelSize.optimized} unit="MB" lowerIsBetter />
              </div>
            </CardContent>
            <CardFooter>
              <p className="text-xs text-muted-foreground">Report {report.id}</p>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
