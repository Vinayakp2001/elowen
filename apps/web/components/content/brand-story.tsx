import Image from "next/image"
import Link from "next/link"

interface BrandStoryProps {
  imageUrl: string
  imageAlt?: string
  headline: string
  body?: string
  ctaLabel?: string
  ctaHref?: string
}

export function BrandStory({
  imageUrl,
  imageAlt = "",
  headline,
  body,
  ctaLabel,
  ctaHref,
}: BrandStoryProps) {
  return (
    <section className="w-full py-16 md:py-24 bg-[#F5F0E8]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">

          {/* Image — left, slightly oversized for drama */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Subtle warm overlay */}
            <div className="absolute inset-0 bg-[#B8975A]/05 mix-blend-multiply" />
          </div>

          {/* Copy — right */}
          <div className="flex flex-col gap-5 md:max-w-md">
            {/* Label + rule */}
            <div className="flex items-center gap-4">
              <span className="block w-8 h-px bg-[#B8975A]" />
              <p className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-[#B8975A]">
                Our Story
              </p>
            </div>

            <h2 className="font-serif text-[2rem] md:text-[2.5rem] leading-[1.15] text-[#2C2C2C]">
              {headline}
            </h2>

            {/* Gold decorative rule */}
            <span className="block w-12 h-px bg-[#B8975A]" />

            {body && (
              <p className="font-sans text-[0.875rem] text-[#8C7B6B] leading-[1.8]">
                {body}
              </p>
            )}

            {!body && (
              <p className="font-sans text-[0.875rem] text-[#8C7B6B] leading-[1.8]">
                Every Elowen piece begins as a sketch, evolves through weeks of craft,
                and arrives as an heirloom. We work with master artisans who have honed
                their craft across generations — because fine jewelry deserves nothing less.
              </p>
            )}

            {ctaLabel && ctaHref && (
              <Link
                href={ctaHref}
                className="self-start mt-2 inline-flex items-center gap-3 font-sans text-[0.68rem] tracking-[0.15em] uppercase text-[#2C2C2C] border-b border-[#2C2C2C] hover:text-[#B8975A] hover:border-[#B8975A] pb-0.5 transition-colors duration-200"
              >
                {ctaLabel}
                <span className="block w-4 h-px bg-current" />
              </Link>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
