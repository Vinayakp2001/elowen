import Image from "next/image"
import Link from "next/link"

interface HeroSectionProps {
  headline: string
  subline?: string
  ctaLabel: string
  ctaHref: string
  imageUrl: string
  imageAlt?: string
  focalX?: number
  focalY?: number
}

export function HeroSection({
  headline,
  subline,
  ctaLabel,
  ctaHref,
  imageUrl,
  imageAlt = "",
  focalX,
  focalY,
}: HeroSectionProps) {
  const objectPosition =
    typeof focalX === "number" && typeof focalY === "number"
      ? `${focalX}% ${focalY}%`
      : "50% 35%"

  return (
    <section className="relative w-full h-screen min-h-[600px] max-h-[960px] overflow-hidden">
      {/* Background image */}
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          priority
          unoptimized
          className="object-cover"
          style={{ objectPosition }}
          sizes="100vw"
        />
      )}

      {/* Rich layered gradient — deep at bottom for text, subtle vignette on sides */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/10 via-transparent to-[#1A1A1A]/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/30 via-transparent to-transparent" />

      {/* Content — bottom left */}
      <div className="absolute bottom-14 left-6 md:left-16 max-w-xl">
        {/* Gold rule above headline */}
        <div className="flex items-center gap-3 mb-5">
          <span className="block w-8 h-px bg-[#B8975A]" />
          <span className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-[#D4B483]">
            Fine Jewelry
          </span>
        </div>

        <h1 className="font-serif text-[3rem] md:text-[4.5rem] leading-[1.05] tracking-[-0.01em] text-[#FDFAF5]">
          {headline}
        </h1>

        {subline && (
          <p className="font-sans text-[0.875rem] text-[#E8D9C0]/90 mt-4 leading-relaxed tracking-wide max-w-sm">
            {subline}
          </p>
        )}

        {/* CTA — bordered button, more premium than underline */}
        <Link
          href={ctaHref}
          className="inline-flex items-center gap-3 mt-8 font-sans text-[0.68rem] tracking-[0.15em] uppercase text-[#FDFAF5] border border-[#FDFAF5]/50 hover:border-[#B8975A] hover:text-[#D4B483] px-6 py-3 transition-all duration-300"
        >
          {ctaLabel}
          <span className="block w-4 h-px bg-current" />
        </Link>
      </div>

      {/* Scroll indicator — bottom center */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="font-sans text-[0.55rem] tracking-[0.2em] uppercase text-[#FDFAF5]">Scroll</span>
        <span className="block w-px h-8 bg-[#FDFAF5]/60" />
      </div>
    </section>
  )
}
