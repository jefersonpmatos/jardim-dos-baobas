import type { MouseEvent } from "react"
export { cn } from "cn"

export function scrollToSection(
  targetId: string,
  options?: {
    event?: MouseEvent<HTMLAnchorElement>
    onBeforeScroll?: () => void
  }
) {
  const target = document.querySelector(targetId)
  if (!target) return

  options?.event?.preventDefault()
  options?.onBeforeScroll?.()

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches

  target.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start",
  })
}
