"use client"

import Image from "next/image"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface GalleryImage {
  url: string
  alt?: string
}

interface ProductGalleryProps {
  images: GalleryImage[]
  title: string
}

export function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!images?.length) return <div className="w-full h-64 bg-[#F5F0E8]" />

  const validImages = images.filter((img) => !!img.url)
  if (!validImages.length) return <div className="w-full h-64 bg-[#F5F0E8]" />

  const active = validImages[activeIndex] ?? validImages[0]
  const total = validImages.length
  const hasMultiple = total > 1

  function prev() {
    setActiveIndex((i) => (i === 0 ? total - 1 : i - 1))
  }

  function next() {
    setActiveIndex((i) => (i === total - 1 ? 0 : i + 1))
  }

  return (
    <>
      {/* ── Desktop: thumbnail strip left + main image ── */}
      <div className="hidden md:flex gap-4 items-start">

        {/* Thumbnail strip */}
        {hasMultiple && (
          <div className="flex flex-col gap-2 w-16 shrink-0 max-h-[600px] overflow-y-auto">
            {validImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                aria-label={`View image ${i + 1}`}
                className={cn(
                  "relative aspect-square w-16 shrink-0 overflow-hidden border transition-colors duration-200",
                  activeIndex === i
                    ? "border-[#2C2C2C]"
                    : "border-transparent hover:border-[#C9B99A]"
                )}
              >
                <Image
                  src={img.url}
                  alt={img.alt ?? `${title} ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </button>
            ))}
          </div>
        )}

        {/* Main image — hover reveals left/right arrows */}
        <div className="group flex-1 relative aspect-square bg-[#F5F0E8] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={active.url}
            src={active.url}
            alt={active.alt ?? title}
            className="w-full h-full object-contain transition-opacity duration-200"
          />

          {/* Prev arrow — appears on group hover, hidden when only 1 image */}
          {hasMultiple && (
            <>
              <button
                onClick={prev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10
                           flex items-center justify-center
                           w-9 h-9 bg-[#FDFAF5]/90 border border-[#E8D9C0]
                           text-[#2C2C2C] hover:bg-[#FDFAF5] hover:border-[#B8975A] hover:text-[#B8975A]
                           transition-all duration-200
                           opacity-0 group-hover:opacity-100
                           -translate-x-1 group-hover:translate-x-0"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>

              <button
                onClick={next}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10
                           flex items-center justify-center
                           w-9 h-9 bg-[#FDFAF5]/90 border border-[#E8D9C0]
                           text-[#2C2C2C] hover:bg-[#FDFAF5] hover:border-[#B8975A] hover:text-[#B8975A]
                           transition-all duration-200
                           opacity-0 group-hover:opacity-100
                           translate-x-1 group-hover:translate-x-0"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
              </button>

              {/* Image counter — bottom right, also hover-only */}
              <div className="absolute bottom-3 right-3 z-10
                              opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="font-sans text-[0.6rem] tracking-[0.1em] text-[#8C7B6B] bg-[#FDFAF5]/80 px-2 py-1">
                  {activeIndex + 1} / {total}
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ── Mobile: full-width image + dot nav + swipe arrows ── */}
      <div className="md:hidden relative bg-[#F5F0E8] aspect-square overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={active.url}
          src={active.url}
          alt={active.alt ?? title}
          className="w-full h-full object-contain"
        />

        {hasMultiple && (
          <>
            {/* Left / right tap zones on mobile — always visible as small arrows */}
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10
                         flex items-center justify-center
                         w-8 h-8 bg-[#FDFAF5]/80 border border-[#E8D9C0]
                         text-[#2C2C2C]"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10
                         flex items-center justify-center
                         w-8 h-8 bg-[#FDFAF5]/80 border border-[#E8D9C0]
                         text-[#2C2C2C]"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            </button>

            {/* Dot indicators — bottom center */}
            <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
              {validImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Go to image ${i + 1}`}
                  className="flex items-center justify-center w-8 h-8"
                >
                  <span
                    className={cn(
                      "block rounded-full transition-all duration-200",
                      activeIndex === i
                        ? "w-2 h-2 bg-[#2C2C2C]"
                        : "w-1.5 h-1.5 bg-[#C9B99A]"
                    )}
                  />
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}
