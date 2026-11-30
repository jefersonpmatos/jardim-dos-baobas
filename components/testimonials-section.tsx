import { Quote } from "lucide-react"
import { TESTIMONIALS_DATA } from "@/lib/site-data"
import { SectionContainer, SectionHeader } from "./sections-shell"

export function TestimonialsSection() {
  return (
    <SectionContainer id="depoimentos">
      <SectionHeader
        title={TESTIMONIALS_DATA.title}
        subtitle={TESTIMONIALS_DATA.subtitle}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {TESTIMONIALS_DATA.items.map((item) => (
          <blockquote
            key={item.name}
            className="flex flex-col rounded-2xl border bg-background p-6 transition-shadow hover:shadow-md"
          >
            <div className="mb-4 flex size-12 shrink-0 items-center justify-center rounded-full border bg-primary text-primary-foreground">
              <Quote className="size-6" />
            </div>
            <p className="flex-1 text-sm leading-relaxed text-muted-foreground md:text-base">
              “{item.quote}”
            </p>
            <footer className="mt-6 border-t pt-4">
              <p className="font-heading font-bold">{item.name}</p>
              <p className="text-xs text-muted-foreground sm:text-sm">
                {item.role}
              </p>
            </footer>
          </blockquote>
        ))}
      </div>
    </SectionContainer>
  )
}
