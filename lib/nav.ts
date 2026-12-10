import {
  LayoutDashboardIcon,
  BoxesIcon,
  GaugeIcon,
  GitCompareArrowsIcon,
  SettingsIcon,
} from "lucide-react"

export const navItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboardIcon },
  { title: "Models", url: "/models", icon: BoxesIcon },
  { title: "Compare", url: "/compare", icon: GitCompareArrowsIcon },
  { title: "KPIs", url: "/kpis", icon: GaugeIcon },
] as const

export const secondaryNavItems = [{ title: "Settings", url: "/settings", icon: SettingsIcon }] as const
