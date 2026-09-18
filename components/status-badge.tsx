import { CheckCircle2Icon, XCircleIcon, AlertTriangleIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import type { PassFail, ModelStatus } from "@/lib/mock-data"

const passFailConfig: Record<
  PassFail,
  { label: string; icon: typeof CheckCircle2Icon; className: string }
> = {
  pass: {
    label: "Pass",
    icon: CheckCircle2Icon,
    className: "border-success/30 bg-success/12 text-success",
  },
  warning: {
    label: "Warning",
    icon: AlertTriangleIcon,
    className: "border-warning/35 bg-warning/12 text-warning",
  },
  fail: {
    label: "Fail",
    icon: XCircleIcon,
    className: "border-destructive/30 bg-destructive/12 text-destructive",
  },
}

export function PassFailBadge({ status, className }: { status: PassFail; className?: string }) {
  const config = passFailConfig[status]
  const Icon = config.icon
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-semibold tracking-wide uppercase",
        config.className,
        className,
      )}
    >
      <Icon className="size-3.5" />
      {config.label}
    </span>
  )
}

const modelStatusConfig: Record<ModelStatus, { label: string; className: string }> = {
  production: { label: "Production", className: "border-success/30 bg-success/12 text-success" },
  staging: { label: "Staging", className: "border-warning/35 bg-warning/12 text-warning" },
  experimental: { label: "Experimental", className: "border-primary/30 bg-primary/10 text-primary" },
  archived: { label: "Archived", className: "border-border bg-muted text-muted-foreground" },
}

export function ModelStatusBadge({ status, className }: { status: ModelStatus; className?: string }) {
  const config = modelStatusConfig[status]
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold tracking-wide uppercase",
        config.className,
        className,
      )}
    >
      {config.label}
    </span>
  )
}
