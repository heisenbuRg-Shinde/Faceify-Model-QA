"use client"

import { usePathname } from "next/navigation"

import { navItems, secondaryNavItems } from "@/lib/nav"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

export function SiteHeader() {
  const pathname = usePathname()
  const current = [...navItems, ...secondaryNavItems].find(
    (item) => item.url === pathname,
  )

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-3 border-b border-border/80 bg-background/95 px-4 backdrop-blur">
      <SidebarTrigger className="size-8 rounded-md text-muted-foreground hover:bg-accent hover:text-foreground" />

      <Separator
        orientation="vertical"
        className="h-4 bg-border/80"
      />

      <div className="flex min-w-0 items-center">
        <h1 className="truncate text-[13px] font-semibold tracking-tight text-foreground">
          {current?.title ?? "Overview"}
        </h1>
      </div>

      <div className="ml-auto" />
    </header>
  )
}
