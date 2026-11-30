import { CTA_DATA } from "@/lib/site-data"
import { PATTERN_OVERLAY_CLASS } from "./sections-shell"
import { PillLink } from "./pill-link"

export function CtaSection() {
  return (
    <div
      id="agendar"
      className="mx-auto my-12 max-w-5xl scroll-mt-20 px-4 sm:px-6 md:my-16"
    >
      <section
        className={`relative isolate space-y-6 overflow-hidden rounded-2xl border px-6 py-12 text-center md:px-12 md:py-20 ${PATTERN_OVERLAY_CLASS}`}
      >
        <div className="mx-auto max-w-2xl space-y-3">
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-5xl">
            {CTA_DATA.title}
          </h2>
          <p className="text-base text-muted-foreground md:text-lg">
            {CTA_DATA.description}
          </p>
        </div>

        <div className="flex flex-col items-stretch justify-center gap-4 pt-2 sm:flex-row sm:items-center">
          {CTA_DATA.actions.map((action) => (
            <PillLink
              key={action.label}
              href={action.href}
              label={action.label}
              variant={action.variant}
              external
            />
          ))}
        </div>
      </section>
    </div>
  )
}
