import { Clock, Home, Users } from "lucide-react"
import { STRUCTURE_DATA, type StructureIconName } from "@/lib/site-data"
import {
  PATTERN_OVERLAY_CLASS,
  SectionContainer,
  SectionHeader,
} from "./sections-shell"

const STRUCTURE_ICONS: Record<StructureIconName, typeof Users> = {
  users: Users,
  home: Home,
}

export function StructureSection() {
  return (
    <SectionContainer id="estrutura">
      <SectionHeader
        title={STRUCTURE_DATA.title}
        subtitle={STRUCTURE_DATA.subtitle}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
        <div
          className={`relative isolate flex flex-col justify-center overflow-hidden rounded-2xl border bg-background p-6 md:col-span-2 md:p-8 ${PATTERN_OVERLAY_CLASS}`}
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full border bg-primary text-primary-foreground">
              <Clock className="size-6" />
            </div>
            <h3 className="font-heading text-xl font-bold">
              {STRUCTURE_DATA.schedulesTitle}
            </h3>
          </div>

          <ul className="space-y-3">
            {STRUCTURE_DATA.schedules.map(({ label, time }) => (
              <li
                key={label}
                className="flex items-center justify-between gap-3 rounded-xl border bg-background px-4 py-3 text-sm md:text-base"
              >
                <span className="font-medium text-foreground">{label}</span>
                <span className="rounded-full bg-primary px-3 py-0.5 font-semibold whitespace-nowrap text-primary-foreground">
                  {time}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 gap-6 md:col-span-3">
          {STRUCTURE_DATA.highlights.map(({ icon, title, text }) => {
            const Icon = STRUCTURE_ICONS[icon]
            return (
              <div
                key={title}
                className="flex items-start gap-4 rounded-2xl border bg-background p-6 transition-shadow hover:shadow-md md:items-center md:p-8"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full border bg-primary text-primary-foreground">
                  <Icon className="size-6" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {text}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </SectionContainer>
  )
}
