import Link from "next/link"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PassFailBadge } from "@/components/status-badge"
import { PageHeader } from "@/components/page-header"
import { testRuns, formatDate } from "@/lib/mock-data"

export default function TestRunsPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Test Runs"
        description="Automated QA evaluation runs across all model versions and datasets"
      />

      <Card>
        <CardHeader>
          <CardTitle>All Runs</CardTitle>
          <CardDescription>{testRuns.length} evaluation runs logged</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Run ID</TableHead>
                <TableHead>Model</TableHead>
                <TableHead>Dataset</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Quality</TableHead>
                <TableHead>Latency</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {testRuns.map((run) => (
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
                  <TableCell className="text-muted-foreground">{run.durationMin} min</TableCell>
                  <TableCell className="font-medium">{run.quality}%</TableCell>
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
