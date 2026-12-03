import Image from "next/image"
import Link from "next/link"
import { formatPrice } from "@/lib/utils"

interface SignatureProduct {
  _id: string
  title: string
  slug: { current: string }
  price: number
  compareAtPrice?: number
  images: Array<{ url: string; alt?: string }>
  isNew?: boolean
  category?: { title: string }
}

interface SignatureCollectionProps {
  products: SignatureProduct[]
}

export function SignatureCollection({ products }: SignatureCollectionProps) {
  if (!products?.length) return null

  const items = products.slice(0, 4)
  const [featured, ...rest] = items

  return (
    <section className="w-full py-16 md:py-24 bg-[#F5F0E8]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        {/* Section header */}
        <div className="mb-10 md:mb-14">
          <p className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-[#B8975A] mb-3">
            Handpicked
          </p>
          <div className="flex items-end justify-between">
            <h2 className="font-serif text-[2rem] md:text-[2.75rem] leading-[1.1] text-[#2C2C2C]">
              Signature Pieces
            </h2>
            <Link
              href="/collections"
              className="hidden md:inline-flex items-center gap-2 font-sans text-[0.65rem] tracking-[0.12em] uppercase text-[#8C7B6B] hover:text-[#B8975A] transition-colors duration-200 border-b border-[#C9B99A] hover:border-[#B8975A] pb-0.5"
            >
              View all
            </Link>
          </div>
          {/* Gold rule */}
          <div className="mt-5 flex items-center gap-4">
            <span className="block flex-1 max-w-[60px] h-px bg-[#B8975A]" />
            <span className="font-sans text-[0.7rem] text-[#8C7B6B] tracking-wide italic">
              Crafted for the discerning few
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">

          {/* Featured — large card, 5 cols */}
          {featured && (
            <Link
              href={`/products/${featured.slug.current}`}
              className="group relative block md:col-span-5 overflow-hidden bg-[#E8D9C0]"
            >
              <div className="relative aspect-[3/4]">
                {featured.images?.[0]?.url && (
                  <Image
                    src={featured.images[0].url}
                    alt={featured.images[0].alt ?? featured.title}
                    fill
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 42vw"
                  />
                )}
                {/* Gradient scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/70 via-transparent to-transparent" />

                {/* Overlay info */}
                <div className="absolute bottom-0 left-0 p-6">
                  {featured.isNew && (
                    <span className="inline-block font-sans text-[0.55rem] tracking-[0.15em] uppercase bg-[#B8975A] text-[#FDFAF5] px-2.5 py-1 mb-3">
                      New
                    </span>
                  )}
                  {featured.category && (
                    <p className="font-sans text-[0.6rem] tracking-[0.15em] uppercase text-[#D4B483] mb-1.5">
                      {featured.category.title}
                    </p>
                  )}
                  <p className="font-serif text-[1.5rem] text-[#FDFAF5] leading-tight">
                    {featured.title}
                  </p>
                  <p className="font-sans text-[0.8rem] text-[#E8D9C0] mt-2">
                    {formatPrice(featured.price)}
                  </p>
                </div>

                {/* Gold border hover */}
                <div className="absolute inset-0 ring-inset ring-0 group-hover:ring-1 group-hover:ring-[#B8975A]/70 transition-all duration-300" />
              </div>
            </Link>
          )}

          {/* Right column — 7 cols */}
          <div className="md:col-span-7 grid grid-cols-1 gap-4 md:gap-5">
            {rest.map((product) => (
              <Link
                key={product._id}
                href={`/products/${product.slug.current}`}
                className="group flex gap-4 md:gap-5 items-stretch bg-white/50 hover:bg-white/80 transition-colors duration-300 overflow-hidden"
              >
                {/* Square image */}
                <div className="relative w-28 md:w-36 flex-shrink-0 overflow-hidden bg-[#E8D9C0]">
                  {product.images?.[0]?.url && (
                    <Image
                      src={product.images[0].url}
                      alt={product.images[0].alt ?? product.title}
                      fill
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                      sizes="144px"
                    />
                  )}
                </div>

                {/* Info */}
                <div className="flex flex-col justify-center py-4 pr-4 gap-1.5">
                  {product.isNew && (
                    <span className="inline-block self-start font-sans text-[0.55rem] tracking-[0.12em] uppercase bg-[#B8975A] text-[#FDFAF5] px-2 py-0.5">
                      New
                    </span>
                  )}
                  {product.category && (
                    <p className="font-sans text-[0.6rem] tracking-[0.12em] uppercase text-[#8C7B6B]">
                      {product.category.title}
                    </p>
                  )}
                  <p className="font-serif text-[1.1rem] text-[#2C2C2C] group-hover:text-[#B8975A] transition-colors duration-200 leading-snug">
                    {product.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-sans text-[0.8rem] text-[#2C2C2C]">
                      {formatPrice(product.price)}
                    </span>
                    {product.compareAtPrice && product.compareAtPrice > product.price && (
                      <span className="font-sans text-[0.75rem] text-[#8C7B6B] line-through">
                        {formatPrice(product.compareAtPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
