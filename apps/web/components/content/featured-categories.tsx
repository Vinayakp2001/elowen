import Image from "next/image"
import Link from "next/link"

interface Category {
  _id: string
  title: string
  slug: { current: string }
  image?: {
    url: string
    alt?: string
    focalX?: number
    focalY?: number
  }
}

interface FeaturedCategoriesProps {
  categories: Category[]
}

export function FeaturedCategories({ categories }: FeaturedCategoriesProps) {
  if (!categories?.length) return null

  const cats = categories.slice(0, 6)
  // Bento layout: first 2 are large (hero tiles), next 4 are small
  const [first, second, ...rest] = cats

  return (
    <section className="w-full py-16 md:py-24 bg-[#FDFAF5]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        {/* Section header */}
        <div className="mb-10 md:mb-14">
          <p className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-[#B8975A] mb-3">
            Explore
          </p>
          <div className="flex items-end justify-between">
            <h2 className="font-serif text-[2rem] md:text-[2.75rem] leading-[1.1] text-[#2C2C2C]">
              Shop by Category
            </h2>
            <Link
              href="/collections"
              className="hidden md:inline-flex items-center gap-2 font-sans text-[0.65rem] tracking-[0.12em] uppercase text-[#8C7B6B] hover:text-[#B8975A] transition-colors duration-200 border-b border-[#C9B99A] hover:border-[#B8975A] pb-0.5"
            >
              View all
            </Link>
          </div>
        </div>

        {/* Bento grid — desktop */}
        <div className="hidden md:grid grid-cols-12 grid-rows-2 gap-3 h-[520px]">

          {/* Large tile 1 — spans 5 cols, full height */}
          {first && (
            <BentoTile cat={first} className="col-span-5 row-span-2" size="large" />
          )}

          {/* Large tile 2 — spans 4 cols, full height */}
          {second && (
            <BentoTile cat={second} className="col-span-4 row-span-2" size="large" />
          )}

          {/* Small tiles — 3 cols, 2 rows */}
          {rest.slice(0, 4).map((cat, i) => (
            <BentoTile key={cat._id} cat={cat} className="col-span-3 row-span-1" size="small" />
          ))}
        </div>

        {/* Mobile — horizontal scroll row */}
        <div className="flex md:hidden gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {cats.map((cat) => {
            const focalX = cat.image?.focalX ?? 50
            const focalY = cat.image?.focalY ?? 50

            return (
              <Link
                key={cat._id}
                href={`/collections/${cat.slug.current}`}
                className="group flex flex-col items-center gap-3 flex-shrink-0"
              >
                <div
                  className="relative overflow-hidden rounded-full bg-[#F0E9DC]"
                  style={{ width: 84, height: 84 }}
                >
                  {cat.image?.url ? (
                    <Image
                      src={cat.image.url}
                      alt={cat.image.alt ?? cat.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ objectPosition: `${focalX}% ${focalY}%` }}
                      sizes="84px"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full border border-[#B8975A] opacity-40" />
                    </div>
                  )}
                </div>
                <span className="font-sans text-[0.68rem] tracking-[0.06em] text-[#2C2C2C] group-hover:text-[#B8975A] transition-colors duration-200 text-center">
                  {cat.title}
                </span>
              </Link>
            )
          })}
        </div>

        {/* Mobile — view all link */}
        <div className="flex md:hidden mt-6">
          <Link
            href="/collections"
            className="font-sans text-[0.65rem] tracking-[0.12em] uppercase text-[#8C7B6B] border-b border-[#C9B99A] pb-0.5"
          >
            View all categories
          </Link>
        </div>

      </div>
    </section>
  )
}

// ─── Bento tile ─────────────────────────────────────────────────────────────

interface BentoTileProps {
  cat: {
    _id: string
    title: string
    slug: { current: string }
    image?: { url: string; alt?: string; focalX?: number; focalY?: number }
  }
  className?: string
  size: "large" | "small"
}

function BentoTile({ cat, className = "", size }: BentoTileProps) {
  const focalX = cat.image?.focalX ?? 50
  const focalY = cat.image?.focalY ?? 50

  return (
    <Link
      href={`/collections/${cat.slug.current}`}
      className={`group relative overflow-hidden block bg-[#E8D9C0] ${className}`}
    >
      {/* Image */}
      {cat.image?.url ? (
        <Image
          src={cat.image.url}
          alt={cat.image.alt ?? cat.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          style={{ objectPosition: `${focalX}% ${focalY}%` }}
          sizes={size === "large" ? "(max-width: 1440px) 42vw" : "(max-width: 1440px) 25vw"}
        />
      ) : (
        /* Placeholder pattern when no image uploaded */
        <div className="absolute inset-0 bg-gradient-to-br from-[#E8D9C0] to-[#C9B99A]" />
      )}

      {/* Bottom gradient scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/65 via-[#1A1A1A]/10 to-transparent" />

      {/* Gold border on hover */}
      <div className="absolute inset-0 ring-inset ring-0 group-hover:ring-1 group-hover:ring-[#B8975A]/70 transition-all duration-300" />

      {/* Label — bottom left */}
      <div className="absolute bottom-0 left-0 p-4 md:p-5">
        {size === "large" && (
          <p className="font-sans text-[0.55rem] tracking-[0.18em] uppercase text-[#D4B483] mb-1.5">
            Collection
          </p>
        )}
        <p className={`font-serif text-[#FDFAF5] leading-tight ${size === "large" ? "text-[1.4rem]" : "text-[1rem]"}`}>
          {cat.title}
        </p>
      </div>
    </Link>
  )
}
