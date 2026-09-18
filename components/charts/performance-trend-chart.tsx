"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { performanceTrend } from "@/lib/mock-data"

const chartConfig: ChartConfig = {
  quality: {
    label: "Quality Score (%)",
    color: "var(--chart-1)",
  },
  latency: {
    label: "Latency (ms)",
    color: "var(--chart-2)",
  },
}

export function PerformanceTrendChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[280px] w-full">
      <AreaChart data={performanceTrend} margin={{ left: -16, right: 8, top: 8 }}>
        <defs>
          <linearGradient id="fillQuality" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-quality)" stopOpacity={0.35} />
            <stop offset="95%" stopColor="var(--color-quality)" stopOpacity={0.02} />
          </linearGradient>
          <linearGradient id="fillLatency" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-latency)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="var(--color-latency)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
        <YAxis yAxisId="left" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} width={36} />
        <YAxis yAxisId="right" orientation="right" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} width={36} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Area
          yAxisId="left"
          dataKey="quality"
          type="monotone"
          fill="url(#fillQuality)"
          stroke="var(--color-quality)"
          strokeWidth={2}
        />
        <Area
          yAxisId="right"
          dataKey="latency"
          type="monotone"
          fill="url(#fillLatency)"
          stroke="var(--color-latency)"
          strokeWidth={2}
        />
      </AreaChart>
    </ChartContainer>
  )
}
