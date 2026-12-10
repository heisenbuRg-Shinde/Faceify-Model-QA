"use client"

import NextImage from "next/image";
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRightIcon, ScanFaceIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const topNavLinks = [
  { title: "Dashboard", url: "/" },
  { title: "Models", url: "/models" },
  { title: "Compare", url: "/compare" },
  { title: "KPIs", url: "/kpis" },
  { title: "Settings", url: "/settings" },
]

export function TopNavbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/60 bg-white/75 backdrop-blur-xl backdrop-saturate-150 shadow-[0_1px_16px_rgba(15,23,42,0.04)] transition-colors">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="relative size-8 shrink-0">
          <NextImage src="/logo.png" alt="Faceify Logo" fill className="object-contain"/>
          </div>
          <span className="text-[17px] font-semibold tracking-tight text-[#0F172A]">
            Faceify Model QA
          </span>
        </Link>

        {/* Center Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {topNavLinks.map((item) => {
            const isActive = pathname === item.url
            return (
              <Link
                key={item.url}
                href={item.url}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[#E6F4F1] text-[#146C78]"
                    : "text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                )}
              >
                {item.title}
              </Link>
            )
          })}
        </nav>

        {/* Right CTA */}
        <Link
          href="/compare"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#1A6B8A] px-4 py-2 text-sm font-medium text-white shadow-sm shadow-[#1A6B8A]/20 transition-all duration-200 hover:bg-[#145873] hover:shadow-md hover:shadow-[#1A6B8A]/25 active:scale-[0.97]"
        >
          <span>Run Evaluation</span>
          <ArrowRightIcon className="size-3.5" />
        </Link>
      </div>
    </header>
  )
}
