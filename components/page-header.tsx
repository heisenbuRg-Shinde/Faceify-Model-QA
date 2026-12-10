interface PageHeaderProps {
  title: string
  accent?: string
  eyebrow?: string
  description?: string
  actions?: React.ReactNode
}

export function PageHeader({
  title,
  accent,
  eyebrow,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <section className="-mx-4 -mt-6 mb-2 border-b border-[#E2ECE9] bg-white px-4 py-8 sm:-mx-6 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          {eyebrow && (
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A6B8A]">
              <span className="size-1.5 rounded-full bg-[#1A6B8A]" />
              {eyebrow}
            </span>
          )}
          <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            {title}
            {accent && (
              <>
                {" "}
                <span className="font-serif italic font-normal text-[#1A6B8A]">
                  {accent}
                </span>
              </>
            )}
          </h1>
          {description && (
            <p className="max-w-2xl text-sm text-[#64748B]">{description}</p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </section>
  )
}
