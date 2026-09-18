import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ModelStatusBadge } from "@/components/status-badge"
import { PageHeader } from "@/components/page-header"
import { models, formatDate } from "@/lib/mock-data"

export default function ModelsPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Models"
        description="All AI model variants tracked across production, staging, and experimental pipelines"
      />

      <Card>
        <CardHeader>
          <CardTitle>Model Registry</CardTitle>
          <CardDescription>{models.length} tracked model builds</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Last Tested</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Latency</TableHead>
                <TableHead>Quality</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {models.map((model) => (
                <TableRow key={model.id}>
                  <TableCell className="font-medium">{model.name}</TableCell>
                  <TableCell className="text-muted-foreground">{model.version}</TableCell>
                  <TableCell>
                    <ModelStatusBadge status={model.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(model.createdDate)}</TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(model.lastTestDate)}</TableCell>
                  <TableCell>{model.modelSizeMb} MB</TableCell>
                  <TableCell>{model.latencyMs} ms</TableCell>
                  <TableCell className="font-medium">{model.qualityScore}%</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {models.map((model) => (
          <Card key={model.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <CardTitle className="text-base">{model.name}</CardTitle>
                  <CardDescription>{model.version}</CardDescription>
                </div>
                <ModelStatusBadge status={model.status} />
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <p className="text-sm text-muted-foreground">{model.description}</p>
              <div className="grid grid-cols-3 gap-2 border-t border-border/70 pt-3 text-center">
                <div>
                  <p className="text-sm font-semibold tabular-nums">{model.qualityScore}%</p>
                  <p className="text-xs text-muted-foreground">Quality</p>
                </div>
                <div>
                  <p className="text-sm font-semibold tabular-nums">{model.latencyMs}ms</p>
                  <p className="text-xs text-muted-foreground">Latency</p>
                </div>
                <div>
                  <p className="text-sm font-semibold tabular-nums">{model.modelSizeMb}MB</p>
                  <p className="text-xs text-muted-foreground">Size</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
