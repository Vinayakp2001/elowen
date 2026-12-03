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

  return (
    <section className="w-full py-12 md:py-16 bg-[#FDFAF5]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section label */}
        <p className="font-sans text-[0.65rem] tracking-[0.15em] uppercase text-[#8C7B6B] mb-8">
          Shop by Category
        </p>

        {/*
          Mobile: horizontal scroll row (like the reference image)
          Desktop: centred flex row that wraps naturally
        */}
        <div className="flex gap-6 md:gap-10 overflow-x-auto pb-2 md:pb-0 md:flex-wrap md:justify-start scrollbar-hide">
          {categories.map((cat) => {
            const focalX = cat.image?.focalX ?? 50
            const focalY = cat.image?.focalY ?? 50
            const objectPosition = `${focalX}% ${focalY}%`

            return (
              <Link
                key={cat._id}
                href={`/collections/${cat.slug.current}`}
                className="group flex flex-col items-center gap-3 flex-shrink-0"
                style={{ minWidth: 80 }}
              >
                {/* Circle image */}
                <div
                  className="relative overflow-hidden rounded-full bg-[#F0E9DC]"
                  style={{ width: 88, height: 88 }}
                >
                  {cat.image?.url ? (
                    <Image
                      src={cat.image.url}
                      alt={cat.image.alt ?? cat.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ objectPosition }}
                      sizes="88px"
                    />
                  ) : (
                    /* placeholder ring if no image uploaded yet */
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full border-2 border-[#B8975A] opacity-40" />
                    </div>
                  )}
                </div>

                {/* Category name */}
                <span className="font-sans text-[0.72rem] tracking-[0.06em] text-[#2C2C2C] group-hover:text-[#B8975A] transition-colors duration-200 text-center leading-tight">
                  {cat.title}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
