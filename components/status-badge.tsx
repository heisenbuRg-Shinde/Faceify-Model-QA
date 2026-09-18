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
    className: "bg-success/10 text-success border-success/20",
  },
  warning: {
    label: "Warning",
    icon: AlertTriangleIcon,
    className: "bg-warning/10 text-warning border-warning/20",
  },
  fail: {
    label: "Fail",
    icon: XCircleIcon,
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
}

export function PassFailBadge({ status, className }: { status: PassFail; className?: string }) {
  const config = passFailConfig[status]
  const Icon = config.icon
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium",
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
  production: { label: "Production", className: "bg-success/10 text-success border-success/20" },
  staging: { label: "Staging", className: "bg-warning/10 text-warning border-warning/20" },
  experimental: { label: "Experimental", className: "bg-primary/10 text-primary border-primary/20" },
  archived: { label: "Archived", className: "bg-muted text-muted-foreground border-border" },
}

export function ModelStatusBadge({ status, className }: { status: ModelStatus; className?: string }) {
  const config = modelStatusConfig[status]
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        config.className,
        className,
      )}
    >
      {config.label}
    </span>
  )
}
