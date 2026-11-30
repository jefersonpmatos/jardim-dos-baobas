import type { MouseEvent } from "react"
import { ArrowUpRightIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface PillLinkProps {
  href: string
  label: string
  variant?: "primary" | "secondary"
  external?: boolean
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void
  className?: string
}

export function PillLink({
  href,
  label,
  variant = "primary",
  external = false,
  onClick,
  className,
}: PillLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noreferrer" } : undefined)}
      className={cn(
        "group inline-flex items-center justify-center rounded-full px-6 py-3 text-base font-semibold transition-colors md:px-7 md:py-3.5 md:text-lg",
        variant === "primary"
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "bg-secondary text-secondary-foreground hover:bg-secondary/90",
        className
      )}
    >
      <span>{label}</span>
      <ArrowUpRightIcon className="ml-2 size-5 transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 md:size-6" />
    </a>
  )
}
