import type { MouseEvent } from "react"
import { Badge } from "@/components/ui/badge"
import { HERO_DATA } from "@/lib/site-data"
import { PATTERN_OVERLAY_CLASS } from "./sections-shell"
import { PillLink } from "./pill-link"

interface HeroSectionProps {
  onNavigate: (e: MouseEvent<HTMLAnchorElement>, targetId: string) => void
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <div id="inicio" className="scroll-mt-20">
      <img
        src={HERO_DATA.imageSrc}
        alt={HERO_DATA.imageAlt}
        className="h-56 w-full object-cover sm:h-72 md:h-96"
      />
      <div
        className={`relative isolate w-full overflow-hidden ${PATTERN_OVERLAY_CLASS}`}
      >
        <section className="relative z-10 mx-auto max-w-5xl space-y-4 px-4 py-12 text-center sm:px-6 md:py-16">
          <Badge variant="secondary" className="px-4 py-3 text-base">
            {HERO_DATA.badge}
          </Badge>

          <h1 className="font-heading text-4xl leading-[1.1] font-semibold sm:text-5xl md:text-6xl">
            {HERO_DATA.titleLine1}
            <br className="hidden sm:block" /> {HERO_DATA.titleLine2}
          </h1>

          <p className="text-muted-foreground md:text-lg">
            {HERO_DATA.description}
          </p>

          <PillLink
            href={HERO_DATA.ctaTarget}
            label={HERO_DATA.ctaLabel}
            onClick={(e) => onNavigate(e, HERO_DATA.ctaTarget)}
          />
        </section>
      </div>
    </div>
  )
}
