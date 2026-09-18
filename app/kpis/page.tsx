import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { PassFailBadge } from "@/components/status-badge"
import { MiniSparkline } from "@/components/charts/mini-sparkline"
import { kpis } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export default function KpisPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold">KPIs</h2>
        <p className="text-sm text-muted-foreground">Key performance indicators tracked against release thresholds</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {kpis.map((kpi) => {
          // Higher target than threshold means higher values are better; otherwise lower is better.
          const higherIsBetter = kpi.target > kpi.threshold
          const progress = higherIsBetter
            ? Math.min(100, (kpi.currentValue / kpi.target) * 100)
            : Math.min(100, (kpi.target / kpi.currentValue) * 100)

          return (
            <Card key={kpi.id}>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base">{kpi.name}</CardTitle>
                  <PassFailBadge status={kpi.status} />
                </div>
                <CardDescription>{kpi.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-semibold tabular-nums">
                    {kpi.currentValue}
                    {kpi.unit}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    target {higherIsBetter ? "\u2265" : "\u2264"} {kpi.target}
                    {kpi.unit}
                  </span>
                </div>
                <Progress
                  value={progress}
                  className={cn(
                    kpi.status === "fail" && "[&>div]:bg-destructive",
                    kpi.status === "warning" && "[&>div]:bg-warning",
                    kpi.status === "pass" && "[&>div]:bg-success",
                  )}
                />
                <div className="flex items-center justify-between border-t pt-3">
                  <span className="text-xs text-muted-foreground">Last 7 runs</span>
                  <MiniSparkline data={kpi.history} status={kpi.status} />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
