import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { PassFailBadge } from "@/components/status-badge"
import { PageHeader } from "@/components/page-header"
import { MiniSparkline } from "@/components/charts/mini-sparkline"
import { kpis } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export default function KpisPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader title="KPIs" description="Key performance indicators tracked against release thresholds" />

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {kpis.map((kpi) => {
          // Higher target than threshold means higher values are better; otherwise lower is better.
          const higherIsBetter = kpi.target > kpi.threshold
          const progress = higherIsBetter
            ? Math.min(100, (kpi.currentValue / kpi.target) * 100)
            : Math.min(100, (kpi.target / kpi.currentValue) * 100)

          return (
            <Card key={kpi.id} size="sm">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-sm">{kpi.name}</CardTitle>
                  <PassFailBadge status={kpi.status} />
                </div>
                <CardDescription className="text-xs">{kpi.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xl font-semibold tabular-nums">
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
                    "h-1.5",
                    kpi.status === "fail" && "[&>div]:bg-destructive",
                    kpi.status === "warning" && "[&>div]:bg-warning",
                    kpi.status === "pass" && "[&>div]:bg-success",
                  )}
                />
                <div className="flex items-center justify-between border-t border-border/70 pt-2.5">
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
