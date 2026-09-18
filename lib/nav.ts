import {
  LayoutDashboardIcon,
  BoxesIcon,
  GaugeIcon,
  FlaskConicalIcon,
  ListChecksIcon,
  FileBarChartIcon,
  SettingsIcon,
} from "lucide-react"

export const navItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboardIcon },
  { title: "Models", url: "/models", icon: BoxesIcon },
  { title: "KPIs", url: "/kpis", icon: GaugeIcon },
  { title: "Test Runs", url: "/test-runs", icon: ListChecksIcon },
  { title: "Experiments", url: "/experiments", icon: FlaskConicalIcon },
  { title: "Reports", url: "/reports", icon: FileBarChartIcon },
] as const

export const secondaryNavItems = [{ title: "Settings", url: "/settings", icon: SettingsIcon }] as const
