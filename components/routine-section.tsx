import { Carrot, Stars, Sun } from "lucide-react"
import { ROUTINE_DATA, type RoutineIconName } from "@/lib/site-data"
import { SectionContainer, SectionHeader } from "./sections-shell"

const ROUTINE_ICONS: Record<RoutineIconName, typeof Sun> = {
  sun: Sun,
  stars: Stars,
  carrot: Carrot,
}

export function RoutineSection() {
  return (
    <SectionContainer id="rotina" className="md:space-y-12">
      <SectionHeader
        title={ROUTINE_DATA.title}
        subtitle={ROUTINE_DATA.subtitle}
      />

      <ol className="relative grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
        <div
          aria-hidden="true"
          className="absolute top-8 right-[16.6%] left-[16.6%] hidden border-t-2 border-dashed border-border md:block"
        />
        <div
          aria-hidden="true"
          className="absolute top-8 bottom-8 left-8 border-l-2 border-dashed border-border md:hidden"
        />

        {ROUTINE_DATA.items.map(({ icon, title, text }) => {
          const Icon = ROUTINE_ICONS[icon]
          return (
            <li
              key={title}
              className="relative flex gap-4 md:flex-col md:items-center md:text-center"
            >
              <div className="relative z-10 flex size-16 shrink-0 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground">
                <Icon className="size-7" />
              </div>
              <div className="md:mt-4">
                <h3 className="font-heading text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground md:text-base">
                  {text}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </SectionContainer>
  )
}
