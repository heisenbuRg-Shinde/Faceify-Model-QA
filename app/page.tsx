import Link from "next/link"
import { ArrowRightIcon, BoxesIcon, ListChecksIcon, FlaskConicalIcon, GaugeIcon } from "lucide-react"

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardAction } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PassFailBadge } from "@/components/status-badge"
import { PageHeader } from "@/components/page-header"
import { PerformanceTrendChart } from "@/components/charts/performance-trend-chart"
import { QualityLatencyChart } from "@/components/charts/quality-latency-chart"
import { kpis, testRuns, models, formatDate } from "@/lib/mock-data"

export default function DashboardPage() {
  const recentRuns = testRuns.slice(0, 5)
  const productionModels = models.filter((m) => m.status === "production").length
  const passingKpis = kpis.filter((k) => k.status === "pass").length

  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader title="Overview" description="Model quality, latency, and release readiness at a glance" />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard
          title="Models Tracked"
          value={models.length.toString()}
          detail={`${productionModels} in production`}
          icon={BoxesIcon}
          href="/models"
        />
        <SummaryCard
          title="KPIs On Target"
          value={`${passingKpis}/${kpis.length}`}
          detail="Meeting release thresholds"
          icon={GaugeIcon}
          href="/kpis"
        />
        <SummaryCard
          title="Test Runs"
          value={testRuns.length.toString()}
          detail="Logged in the last 90 days"
          icon={ListChecksIcon}
          href="/test-runs"
        />
        <SummaryCard
          title="Active Experiments"
          value="6"
          detail="Optimization techniques evaluated"
          icon={FlaskConicalIcon}
          href="/experiments"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Performance Trend</CardTitle>
            <CardDescription>Latency and quality score for the Acne Assessment model over the last quarter</CardDescription>
          </CardHeader>
          <CardContent>
            <PerformanceTrendChart />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Quality vs. Latency</CardTitle>
            <CardDescription>Trade-off across all tracked model builds</CardDescription>
          </CardHeader>
          <CardContent>
            <QualityLatencyChart />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Test Runs</CardTitle>
          <CardDescription>Latest automated QA evaluations across all models</CardDescription>
          <CardAction>
            <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/test-runs" />}>
              View all
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Run ID</TableHead>
                <TableHead>Model</TableHead>
                <TableHead>Dataset</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Quality</TableHead>
                <TableHead>Latency</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentRuns.map((run) => (
                <TableRow key={run.id}>
                  <TableCell className="font-medium">
                    <Link href={`/test-runs/${run.id}`} className="hover:underline">
                      {run.id}
                    </Link>
                  </TableCell>
                  <TableCell>
                    {run.model} <span className="text-muted-foreground">{run.version}</span>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{run.dataset}</TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(run.date)}</TableCell>
                  <TableCell>{run.quality}%</TableCell>
                  <TableCell>{run.latencyMs} ms</TableCell>
                  <TableCell>
                    <PassFailBadge status={run.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

function SummaryCard({
  title,
  value,
  detail,
  icon: Icon,
  href,
}: {
  title: string
  value: string
  detail: string
  icon: React.ComponentType<{ className?: string }>
  href: string
}) {
  return (
    <Link href={href}>
      <Card size="sm" className="transition-colors hover:border-primary/30 hover:bg-accent/40">
        <CardHeader>
          <CardDescription>{title}</CardDescription>
          <CardTitle className="text-xl font-semibold tabular-nums">{value}</CardTitle>
          <CardAction>
            <div className="flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Icon className="size-3.5" />
            </div>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">{detail}</p>
        </CardContent>
      </Card>
    </Link>
  )
}
