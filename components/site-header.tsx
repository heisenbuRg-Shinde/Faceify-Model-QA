"use client"

import { usePathname } from "next/navigation"
import { BellIcon } from "lucide-react"

import { navItems, secondaryNavItems } from "@/lib/nav"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { activeModel } from "@/lib/mock-data"

export function SiteHeader() {
  const pathname = usePathname()
  const current = [...navItems, ...secondaryNavItems].find((item) => item.url === pathname)

  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4">
      <SidebarTrigger />
      <Separator orientation="vertical" className="mr-2 h-4" />
      <h1 className="text-sm font-semibold tracking-tight">{current?.title ?? "Dashboard"}</h1>
      <div className="ml-auto flex items-center gap-3">
        <Badge variant="outline" className="hidden gap-1.5 border-border/70 font-normal text-muted-foreground sm:flex">
          <span className="size-1.5 rounded-full bg-success" />
          Active build: {activeModel.name} {activeModel.version}
        </Badge>
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <BellIcon />
        </Button>
      </div>
    </header>
  )
}
