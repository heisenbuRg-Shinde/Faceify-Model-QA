"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ScanFaceIcon } from "lucide-react"

import { navItems, secondaryNavItems } from "@/lib/nav"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-sidebar-border bg-sidebar"
    >
      <SidebarHeader className="px-3 pb-5 pt-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              className="h-11 rounded-lg px-2 hover:bg-sidebar-accent/50"
              render={<Link href="/" />}
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground shadow-sm shadow-sidebar-primary/20">
                <ScanFaceIcon className="size-[18px]" />
              </div>

              <div className="grid flex-1 text-left leading-tight">
                <span className="truncate text-[14px] font-semibold tracking-tight text-sidebar-foreground">
                  Facefiy
                </span>
                <span className="truncate text-[10px] font-medium tracking-[0.12em] text-sidebar-foreground/45">
                  MODEL QA PLATFORM
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <SidebarGroup className="py-1">
          <SidebarGroupLabel className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-sidebar-foreground/40">
            Workspace
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.url

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      isActive={isActive}
                      tooltip={item.title}
                      className="relative h-9 rounded-md px-3 text-[13px] font-medium text-sidebar-foreground/65 transition-colors hover:bg-sidebar-accent/60 hover:text-sidebar-foreground data-[active=true]:bg-sidebar-accent/70 data-[active=true]:text-sidebar-foreground data-[active=true]:after:absolute data-[active=true]:after:inset-y-2 data-[active=true]:after:left-0 data-[active=true]:after:w-[2px] data-[active=true]:after:rounded-full data-[active=true]:after:bg-sidebar-primary"
                      render={<Link href={item.url} />}
                    >
                      <item.icon className="size-[17px]" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto py-2">
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {secondaryNavItems.map((item) => {
                const isActive = pathname === item.url

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      isActive={isActive}
                      tooltip={item.title}
                      className="relative h-9 rounded-md px-3 text-[13px] font-medium text-sidebar-foreground/65 transition-colors hover:bg-sidebar-accent/60 hover:text-sidebar-foreground data-[active=true]:bg-sidebar-accent/70 data-[active=true]:text-sidebar-foreground data-[active=true]:after:absolute data-[active=true]:after:inset-y-2 data-[active=true]:after:left-0 data-[active=true]:after:w-[2px] data-[active=true]:after:rounded-full data-[active=true]:after:bg-sidebar-primary"
                      render={<Link href={item.url} />}
                    >
                      <item.icon className="size-[17px]" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border px-3 py-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              className="h-11 rounded-lg px-2 hover:bg-sidebar-accent/50"
            >
              <Avatar className="size-7 shrink-0 rounded-md">
                <AvatarFallback className="rounded-md border border-sidebar-border bg-sidebar-accent text-[10px] font-semibold text-sidebar-foreground/80">
                  QA
                </AvatarFallback>
              </Avatar>

              <div className="grid flex-1 text-left leading-tight">
                <span className="truncate text-xs font-medium text-sidebar-foreground">
                  QA Reviewer
                </span>
                <span className="truncate text-[10px] text-sidebar-foreground/45">
                  reviewer@facefiy.dev
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
