"use client"

import { useEffect, useState } from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { GALLERY_DATA } from "@/lib/site-data"
import { SectionContainer, SectionHeader } from "./sections-shell"

export function GallerySection() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!api) return

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap())

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  return (
    <SectionContainer id="galeria">
      <SectionHeader
        title={GALLERY_DATA.title}
        subtitle={GALLERY_DATA.subtitle}
      />

      <Carousel
        setApi={setApi}
        opts={{ align: "start", loop: true }}
        className="sm:px-12"
      >
        <CarouselContent className="-ml-4">
          {GALLERY_DATA.photos.map((photo) => (
            <CarouselItem
              key={photo.src}
              className="basis-[85%] pl-4 md:basis-1/2"
            >
              <figure className="group relative overflow-hidden rounded-2xl border bg-background">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aspect-4/3 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* Degradê escuro no fundo para garantir leitura do texto */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-center text-sm font-medium text-white">
                  {photo.caption}
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>

      {count > 1 && (
        <div className="mt-6 flex justify-center gap-2">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => api?.scrollTo(index)}
              aria-label={`Ir para slide ${index + 1}`}
              className={`h-2 rounded-full transition-all ${
                current === index
                  ? "w-6 bg-primary"
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
            />
          ))}
        </div>
      )}
    </SectionContainer>
  )
}
