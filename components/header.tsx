"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SCHOOL_INFO, SITE_SECTIONS } from "@/lib/site-data"
import { scrollToSection } from "@/lib/utils"

interface SiteHeaderProps {
  ctaLabel: string
  ctaTarget: string
}

export function SiteHeader({ ctaLabel, ctaTarget }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    scrollToSection(targetId, {
      event: e,
      onBeforeScroll: () => setMobileMenuOpen(false),
    })
  }

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
        scrolled && "border-b bg-background/95 shadow-sm backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#inicio"
          onClick={(e) => handleNav(e, "#inicio")}
          className="shrink-0"
        >
          <img
            src={SCHOOL_INFO.logoSrc}
            alt={SCHOOL_INFO.name}
            className="h-8 w-auto"
          />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 md:flex"
        >
          {SITE_SECTIONS.map((section) => (
            <Button key={section.targetId} variant="ghost">
              <a
                href={section.targetId}
                onClick={(e) => handleNav(e, section.targetId)}
              >
                {section.title}
              </a>
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SCHOOL_INFO.whatsappUrl}
            className={buttonVariants({ variant: "default" })}
          >
            {ctaLabel}
          </a>

          <Button
            type="button"
            variant="outline"
            size="icon"
            className="md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden",
          mobileMenuOpen
            ? "grid-rows-[1fr] border-t opacity-100"
            : "grid-rows-[0fr] opacity-0"
        )}
      >
        <nav
          aria-label="Navegação mobile"
          className="min-h-0 bg-background px-4 py-4"
        >
          <ul className="flex flex-col gap-1">
            {SITE_SECTIONS.map((section) => (
              <li key={section.targetId}>
                <a
                  href={section.targetId}
                  onClick={(e) => handleNav(e, section.targetId)}
                  className="block rounded-lg px-3 py-2.5 font-medium text-foreground transition-colors hover:bg-muted"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t pt-3">
            <Button className="w-full">
              <a href={ctaTarget} onClick={(e) => handleNav(e, ctaTarget)}>
                {ctaLabel}
              </a>
            </Button>
            <a
              href={SCHOOL_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: "default" }),
                "group inline-flex items-center justify-center rounded-full px-6 py-3 text-base font-semibold transition-colors md:px-7 md:py-3.5 md:text-lg"
              )}
            >
              {ctaLabel}
              <ArrowUpRight />
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
