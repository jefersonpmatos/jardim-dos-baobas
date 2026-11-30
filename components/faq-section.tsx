import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQ_DATA } from "@/lib/site-data"
import { SectionContainer, SectionHeader } from "./sections-shell"

export function FaqSection() {
  return (
    <SectionContainer id="faq" className="max-w-3xl">
      <SectionHeader title={FAQ_DATA.title} subtitle={FAQ_DATA.subtitle} />

      <Accordion
        className="rounded-2xl border bg-background"
        defaultValue={[FAQ_DATA.items[0].q]}
      >
        {FAQ_DATA.items.map((faq) => (
          <AccordionItem
            key={faq.q}
            value={faq.q}
            className="border-b px-4 last:border-b-0 md:px-6"
          >
            <AccordionTrigger className="text-left font-heading text-base font-bold md:text-lg">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground md:text-base">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </SectionContainer>
  )
}
