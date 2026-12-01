"use client"

import { CtaSection } from "@/components/cta-section"
import { FaqSection } from "@/components/faq-section"
import { SiteFooter } from "@/components/footer"
import { GallerySection } from "@/components/gallery-section"
import { SiteHeader } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ManifestoSection } from "@/components/manifesto-section"
import { RoutineSection } from "@/components/routine-section"
import { StructureSection } from "@/components/structure-section"
import { TeamSection } from "@/components/team-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { VideoSection } from "@/components/video-section"
import { HERO_DATA } from "@/lib/site-data"
import { scrollToSection } from "@/lib/utils"
import type { MouseEvent } from "react"

export default function Page() {
  const handleNavigate = (
    e: MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    scrollToSection(targetId, { event: e })
  }
  return (
    <>
      <SiteHeader
        ctaLabel={HERO_DATA.ctaLabel}
        ctaTarget={HERO_DATA.ctaTarget}
      />
      <main className="overflow-x-clip pt-16">
        <HeroSection onNavigate={handleNavigate} />
        <ManifestoSection onNavigate={handleNavigate} />
        <RoutineSection />
        <StructureSection />
        <GallerySection />
        <VideoSection />
        {/* <TeamSection /> */}
        <TestimonialsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <SiteFooter onNavigate={handleNavigate} />
    </>
  )
}
