import { ArrowUpRightIcon } from "lucide-react"
import { SCHOOL_INFO } from "@/lib/site-data"

const ctas = [
  {
    label: "Conversar no WhatsApp",
    href: SCHOOL_INFO.whatsappUrl,
    style: "bg-primary text-primary-foreground hover:bg-primary/90",
  },
  {
    label: "Seguir no Instagram",
    href: SCHOOL_INFO.instagramUrl,
    style: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
  },
]

export function CtaFinal() {
  return (
    <div className="mx-auto my-12 max-w-5xl px-4 sm:px-6 md:my-16">
      <section className="relative isolate space-y-6 overflow-hidden rounded-2xl border px-6 py-12 text-center before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-[url('/pattern-3.png')] before:mask-[linear-gradient(to_bottom,black_0%,transparent_100%)] before:bg-repeat-space before:opacity-30 before:content-[''] md:px-12 md:py-20">
        <div className="mx-auto max-w-2xl space-y-3">
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-5xl">
            Venha nos conhecer
          </h2>
          <p className="text-base text-muted-foreground md:text-lg">
            Agende uma visita e venha sentir de perto o ritmo, o cuidado e a
            natureza da nossa escola.
          </p>
        </div>

        <div className="flex flex-col items-stretch justify-center gap-4 pt-2 sm:flex-row sm:items-center">
          {ctas.map(({ label, href, style }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className={`group inline-flex items-center justify-center rounded-full px-6 py-3 text-base font-semibold transition-colors md:px-7 md:py-3.5 md:text-lg ${style}`}
            >
              {label}
              <ArrowUpRightIcon className="ml-2 size-5 transition-transform ease-out group-hover:translate-x-1 group-hover:-translate-y-1 md:size-6" />
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
