export function SiteFooter() {
  return (
    <footer className="w-full border-t border-[#F3E2D3] bg-[#FDF1E6]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A6B4C]">
            FACIFY MODEL QA PLATFORM
          </span>
          <p className="text-2xl font-semibold tracking-tight text-[#0F172A]">
            Baseline vs. INT8,{" "}
            <span className="font-serif italic font-normal text-[#A85A32]">
              verified.
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-full border border-[#F0DFCF] bg-white px-4 py-2 shadow-xs">
          <div className="flex size-8 items-center justify-center rounded-full bg-[#E6F4F1] text-xs font-semibold text-[#146C78]">
            QA
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-semibold text-[#0F172A]">
              QA Reviewer
            </span>
            <span className="text-[11px] text-[#64748B]">
              reviewer@facefiy.dev
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
