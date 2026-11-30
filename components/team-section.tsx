import { TEAM_DATA } from "@/lib/site-data"
import { PATTERN_OVERLAY_CLASS, SectionHeader } from "./sections-shell"

export function TeamSection() {
  return (
    <div id="equipe" className="relative isolate scroll-mt-20">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 ${PATTERN_OVERLAY_CLASS}`}
      />
      <section className="mx-auto max-w-5xl space-y-8 px-4 py-12 text-center sm:px-6 md:space-y-10 md:py-16">
        <SectionHeader title={TEAM_DATA.title} subtitle={TEAM_DATA.subtitle} />

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {TEAM_DATA.members.map((member) => (
            <div key={member.name} className="space-y-3 text-center">
              <div className="mx-auto aspect-square w-full overflow-hidden rounded-2xl border bg-muted">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-heading text-base font-bold sm:text-lg">
                  {member.name}
                </h3>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
