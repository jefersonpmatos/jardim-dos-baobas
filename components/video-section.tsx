"use client"

import { useEffect, useRef } from "react"
import { VIDEO_DATA } from "@/lib/site-data"
import { SectionContainer, SectionHeader } from "./sections-shell"

let instagramScriptLoaded = false

export function VideoSection() {
  const instagramEmbedRef = useRef<HTMLDivElement>(null)
  const instagramPermalink = "https://www.instagram.com/reel/DR4lKZDjQ3u/"

  useEffect(() => {
    if (!instagramScriptLoaded) {
      const script = document.createElement("script")
      script.src = "//www.instagram.com/embed.js"
      script.async = true
      script.onload = () => {
        instagramScriptLoaded = true
        if (window.instgrm) {
          window.instgrm.Embeds.process()
        }
      }
      document.head.appendChild(script)
    } else if (window.instgrm && instagramEmbedRef.current) {
      window.instgrm.Embeds.process()
    }
  }, [instagramPermalink])

  return (
    <SectionContainer>
      <SectionHeader title={VIDEO_DATA.title} subtitle={VIDEO_DATA.subtitle} />

      <div
        ref={instagramEmbedRef}
        className="mx-auto max-h-115 w-full max-w-95 overflow-hidden rounded-2xl border bg-muted"
      >
        <blockquote
          className="instagram-media"
          data-instgrm-permalink={instagramPermalink}
          data-instgrm-version="14"
          style={{
            background: "#FFF",
            border: "0",
            borderRadius: "3px",
            margin: "0",
            maxWidth: "100%",
            minWidth: "100%",
            width: "100%",
            padding: "0",
          }}
        >
          <a
            href={instagramPermalink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Carregando vídeo do Instagram...
          </a>
        </blockquote>
      </div>
    </SectionContainer>
  )
}

// Adiciona a declaração de tipo para evitar erros do TypeScript com window.instgrm
declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void
      }
    }
  }
}
