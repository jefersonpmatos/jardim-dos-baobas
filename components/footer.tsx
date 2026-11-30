import type { MouseEvent } from "react"
import { MapPin, MessageCircleMore } from "lucide-react"
import { CONTACTS, SCHOOL_INFO, type ContactKind } from "@/lib/site-data"

interface SiteFooterProps {
  onNavigate: (e: MouseEvent<HTMLAnchorElement>, targetId: string) => void
}

function ContactIcon({ kind }: { kind: ContactKind }) {
  if (kind === "maps") return <MapPin className="size-4 shrink-0" />
  if (kind === "whatsapp")
    return <MessageCircleMore className="size-4 shrink-0" />

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="size-4 shrink-0"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  )
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(SCHOOL_INFO.mapsQuery)}&output=embed`

  return (
    <footer className="bg-primary tracking-[.06em] text-primary-foreground">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 md:items-start md:gap-12 md:py-16">
        <div className="flex flex-col items-center gap-3 text-center md:items-start md:text-left">
          <a
            href="#inicio"
            onClick={(e) => onNavigate(e, "#inicio")}
            className="flex items-center gap-2"
          >
            <img
              src={SCHOOL_INFO.logoSrc}
              alt={SCHOOL_INFO.name}
              className="h-20 object-contain brightness-0"
            />
          </a>
          <p className="text-xs text-primary-foreground/80 sm:text-sm">
            {SCHOOL_INFO.tagline}
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 text-center text-xs text-primary-foreground/80 sm:text-sm md:items-start md:text-left">
          <span className="font-semibold tracking-wider text-primary-foreground uppercase">
            Contato & Localização
          </span>
          {CONTACTS.map(({ id, href, label }) => (
            <a
              key={id}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 py-0.5 transition-colors hover:text-primary-foreground"
            >
              <ContactIcon kind={id} />
              <span>{label}</span>
            </a>
          ))}
        </div>

        <div className="w-full overflow-hidden rounded-2xl border border-primary-foreground/20">
          <iframe
            title={`Localização do ${SCHOOL_INFO.name}`}
            src={embedSrc}
            className="h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-5 text-center text-[11px] text-primary-foreground/70 sm:px-6 md:flex-row">
          <div>
            © {new Date().getFullYear()} {SCHOOL_INFO.name}. Todos os direitos
            reservados.
          </div>
          <div className="flex items-center gap-1.5">
            <span>{SCHOOL_INFO.developer.prefix}</span>
            <a
              href={SCHOOL_INFO.developer.href}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-primary-foreground underline-offset-4 hover:underline"
            >
              {SCHOOL_INFO.developer.name}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
