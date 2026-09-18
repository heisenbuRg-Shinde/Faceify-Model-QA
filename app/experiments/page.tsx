import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PassFailBadge } from "@/components/status-badge"
import { experiments } from "@/lib/mock-data"

export default function ExperimentsPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold">Experiments</h2>
        <p className="text-sm text-muted-foreground">
          Optimization experiments comparing techniques for reducing latency, memory, and model size
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Optimization Experiments</CardTitle>
          <CardDescription>{experiments.length} experiments logged against baseline models</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Experiment</TableHead>
                <TableHead>Base Model</TableHead>
                <TableHead>Technique</TableHead>
                <TableHead>Dataset</TableHead>
                <TableHead>Quality</TableHead>
                <TableHead>Latency</TableHead>
                <TableHead>Memory</TableHead>
                <TableHead>Model Size</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {experiments.map((exp) => (
                <TableRow key={exp.id}>
                  <TableCell className="font-medium">
                    {exp.id}
                    <p className="font-normal text-muted-foreground">{exp.name}</p>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{exp.model}</TableCell>
                  <TableCell className="text-muted-foreground">{exp.technique}</TableCell>
                  <TableCell className="text-muted-foreground">{exp.dataset}</TableCell>
                  <TableCell>{exp.qualityResult}%</TableCell>
                  <TableCell>{exp.latencyMs} ms</TableCell>
                  <TableCell>{exp.memoryMb} MB</TableCell>
                  <TableCell>{exp.modelSizeMb} MB</TableCell>
                  <TableCell>
                    <PassFailBadge status={exp.status} />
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
