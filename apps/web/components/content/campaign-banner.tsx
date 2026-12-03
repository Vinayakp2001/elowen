import Image from "next/image"
import Link from "next/link"

interface CampaignBannerProps {
  imageUrl: string
  imageAlt?: string
  headline: string
  ctaLabel: string
  ctaHref: string
}

export function CampaignBanner({
  imageUrl,
  imageAlt = "",
  headline,
  ctaLabel,
  ctaHref,
}: CampaignBannerProps) {
  return (
    <section className="w-full bg-[#2C2C2C]">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[420px] md:min-h-[500px]">

          {/* Left — editorial image, full bleed */}
          <div className="relative overflow-hidden min-h-[300px] md:min-h-0">
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Subtle right-edge fade into the text panel on desktop */}
            <div className="hidden md:block absolute inset-y-0 right-0 w-16 bg-gradient-to-r from-transparent to-[#2C2C2C]" />
          </div>

          {/* Right — text panel on charcoal */}
          <div className="flex flex-col justify-center px-8 md:px-14 py-12 md:py-16 bg-[#2C2C2C]">
            {/* Top gold rule */}
            <div className="flex items-center gap-3 mb-7">
              <span className="block w-8 h-px bg-[#B8975A]" />
              <span className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-[#B8975A]">
                Featured
              </span>
            </div>

            <h2 className="font-serif text-[2rem] md:text-[2.75rem] leading-[1.1] text-[#FDFAF5]">
              {headline}
            </h2>

            <p className="font-sans text-[0.8rem] text-[#8C7B6B] mt-4 leading-relaxed max-w-xs">
              Discover pieces that tell your story — crafted by hand, worn for a lifetime.
            </p>

            <Link
              href={ctaHref}
              className="self-start mt-8 inline-flex items-center gap-3 font-sans text-[0.68rem] tracking-[0.15em] uppercase text-[#FDFAF5] border border-[#FDFAF5]/30 hover:border-[#B8975A] hover:text-[#D4B483] px-6 py-3 transition-all duration-300"
            >
              {ctaLabel}
              <span className="block w-4 h-px bg-current" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  )
}
