import type { Metadata } from "next"
import { Sour_Gummy, Nunito_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { SCHOOL_INFO } from "@/lib/site-data"

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
})

const sourGummy = Sour_Gummy({
  subsets: ["latin"],
  variable: "--font-sour-gummy",
})

const SITE_URL = "https://jardimdosbaobas.com.br" // Troque pelo domínio real

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SCHOOL_INFO.name} | Pedagogia Waldorf em ${SCHOOL_INFO.city}`,
    template: `%s | ${SCHOOL_INFO.name}`,
  },
  description:
    "Escola de educação infantil com pedagogia Waldorf em Campina Grande (PB) para crianças de 19 meses a 5 anos. Brincar livre, natureza e alimentação orgânica.",
  keywords: [
    "Jardim dos Baobás",
    "pedagogia Waldorf",
    "escola infantil Campina Grande",
    "educação infantil 19 meses a 5 anos",
    "escola Waldorf Paraíba",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: SCHOOL_INFO.name,
    title: `${SCHOOL_INFO.name} | Pedagogia Waldorf em ${SCHOOL_INFO.city}`,
    description:
      "Espaço de aprendizagem e desenvolvimento infantil guiado pela pedagogia Waldorf em Campina Grande - PB.",
    images: [
      {
        url: SCHOOL_INFO.heroImageSrc,
        width: 1200,
        height: 630,
        alt: "Crianças do Jardim dos Baobás brincando",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SCHOOL_INFO.name} | Pedagogia Waldorf em ${SCHOOL_INFO.city}`,
    description:
      "Educação infantil de 19 meses a 5 anos com pedagogia Waldorf em Campina Grande - PB.",
    images: [SCHOOL_INFO.heroImageSrc],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        "font-sans",
        nunitoSans.variable,
        sourGummy.variable
      )}
    >
      <body className="bg-background">
        <script type="application/ld+json" />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          enableSystem={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
