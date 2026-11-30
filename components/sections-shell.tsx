import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export const PATTERN_OVERLAY_CLASS =
  "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-[url('/pattern-3.png')] before:mask-[linear-gradient(to_bottom,black_0%,transparent_100%)] before:bg-repeat-space before:opacity-30 before:content-['']"

interface SectionHeaderProps {
  title: string
  subtitle?: string
  className?: string
}

export function SectionHeader({
  title,
  subtitle,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mx-auto max-w-2xl space-y-3 text-center", className)}>
      <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base text-muted-foreground md:text-lg">{subtitle}</p>
      )}
    </div>
  )
}

interface SectionContainerProps {
  id?: string
  children: ReactNode
  className?: string
}

export function SectionContainer({
  id,
  children,
  className,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn(
        "mx-auto my-12 max-w-5xl scroll-mt-20 space-y-8 px-4 sm:px-6 md:my-16 md:space-y-10",
        className
      )}
    >
      {children}
    </section>
  )
}
