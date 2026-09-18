"use client"

import { Line, LineChart } from "recharts"

import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import type { PassFail } from "@/lib/mock-data"

const chartConfig: ChartConfig = {
  success: { label: "Pass", color: "var(--success)" },
  warning: { label: "Warning", color: "var(--warning)" },
  fail: { label: "Fail", color: "var(--destructive)" },
}

export function MiniSparkline({ data, status }: { data: number[]; status: PassFail }) {
  const points = data.map((value, index) => ({ index, value }))
  const strokeColor = status === "pass" ? "var(--success)" : status === "warning" ? "var(--warning)" : "var(--destructive)"

  return (
    <ChartContainer config={chartConfig} className="h-8 w-24 aspect-auto">
      <LineChart data={points} margin={{ top: 2, bottom: 2, left: 2, right: 2 }}>
        <Line dataKey="value" type="monotone" stroke={strokeColor} strokeWidth={2} dot={false} isAnimationActive={false} />
      </LineChart>
    </ChartContainer>
  )
}
