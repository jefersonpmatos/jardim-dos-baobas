import type { MouseEvent } from "react"
import { MANIFESTO_DATA, SCHOOL_INFO } from "@/lib/site-data"
import { PATTERN_OVERLAY_CLASS } from "./sections-shell"
import { PillLink } from "./pill-link"

interface ManifestoSectionProps {
  onNavigate: (e: MouseEvent<HTMLAnchorElement>, targetId: string) => void
}

function renderManifestoParagraph(text: string) {
  const marker = SCHOOL_INFO.name
  const index = text.indexOf(marker)
  if (index === -1) return text

  return (
    <>
      {text.slice(0, index)}
      <strong>{marker}</strong>
      {text.slice(index + marker.length)}
    </>
  )
}

export function ManifestoSection({ onNavigate }: ManifestoSectionProps) {
  return (
    <div
      id="a-escola"
      className="mx-auto my-12 max-w-5xl scroll-mt-20 px-4 sm:px-6 md:my-16"
    >
      <section
        className={`relative isolate flex flex-col items-center overflow-hidden rounded-2xl border px-6 py-12 md:px-12 md:py-20 ${PATTERN_OVERLAY_CLASS}`}
      >
        <img
          src={MANIFESTO_DATA.logoSrc}
          alt={MANIFESTO_DATA.logoAlt}
          width={96}
          height={96}
          className="mb-6 size-20 md:mb-8 md:size-24"
        />

        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-5xl">
            {MANIFESTO_DATA.title}
          </h2>
          <p className="text-base text-muted-foreground md:text-lg">
            {MANIFESTO_DATA.subtitle}
          </p>

          <div className="space-y-4 text-base leading-relaxed text-foreground/90 md:text-lg">
            {MANIFESTO_DATA.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{renderManifestoParagraph(paragraph)}</p>
            ))}
          </div>

          <PillLink
            href={MANIFESTO_DATA.ctaTarget}
            label={MANIFESTO_DATA.ctaLabel}
            onClick={(e) => onNavigate(e, MANIFESTO_DATA.ctaTarget)}
            className="mt-4"
          />
        </div>
      </section>
    </div>
  )
}
