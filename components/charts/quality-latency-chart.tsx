"use client"

import { CartesianGrid, Scatter, ScatterChart, XAxis, YAxis, ZAxis } from "recharts"

import { ChartContainer, ChartTooltip, type ChartConfig } from "@/components/ui/chart"
import { qualityVsLatency } from "@/lib/mock-data"

const chartConfig: ChartConfig = {
  quality: {
    label: "Quality Score (%)",
    color: "var(--chart-1)",
  },
}

export function QualityLatencyChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[280px] w-full">
      <ScatterChart margin={{ left: -16, right: 8, top: 8, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="latency"
          name="Latency"
          unit="ms"
          type="number"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          fontSize={12}
        />
        <YAxis
          dataKey="quality"
          name="Quality"
          unit="%"
          type="number"
          domain={[70, 100]}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          fontSize={12}
          width={36}
        />
        <ZAxis dataKey="sizeMb" range={[60, 300]} name="Model Size" unit="MB" />
        <ChartTooltip
          cursor={{ strokeDasharray: "3 3" }}
          content={({ active, payload }) => {
            if (!active || !payload?.length) return null
            const point = payload[0].payload
            return (
              <div className="rounded-lg border bg-background px-3 py-2 text-xs shadow-md">
                <p className="mb-1 font-medium">{point.model}</p>
                <p className="text-muted-foreground">Quality: {point.quality}%</p>
                <p className="text-muted-foreground">Latency: {point.latency}ms</p>
                <p className="text-muted-foreground">Size: {point.sizeMb}MB</p>
              </div>
            )
          }}
        />
        <Scatter data={qualityVsLatency} fill="var(--color-quality)" fillOpacity={0.75} />
      </ScatterChart>
    </ChartContainer>
  )
}
