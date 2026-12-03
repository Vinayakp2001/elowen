import Link from "next/link"
import { ProductCard } from "@/components/commerce/product-card"

interface Product {
  _id: string
  title: string
  slug: { current: string }
  sku: string
  price: number
  compareAtPrice?: number
  images: Array<{ url: string; alt?: string }>
  isNew?: boolean
  inStock?: boolean
  codAvailable?: boolean
  category?: { title: string }
}

interface ProductHighlightsProps {
  products: Product[]
  sectionTitle?: string
  sectionSubtitle?: string
}

export function ProductHighlights({
  products,
  sectionTitle = "Featured Pieces",
  sectionSubtitle = "Jewellery pieces everyone's eyeing right now",
}: ProductHighlightsProps) {
  if (!products?.length) return null

  return (
    <section className="w-full py-16 md:py-24 bg-[#FDFAF5]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        {/* Section header — centred, editorial */}
        <div className="text-center mb-10 md:mb-14">
          <p className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-[#B8975A] mb-3">
            Trending Now
          </p>
          <h2 className="font-serif text-[2rem] md:text-[2.75rem] leading-[1.1] text-[#2C2C2C]">
            {sectionTitle}
          </h2>
          <p className="font-sans text-[0.8rem] text-[#8C7B6B] mt-3 tracking-wide">
            {sectionSubtitle}
          </p>
          {/* Centred gold rule */}
          <div className="flex items-center justify-center mt-5 gap-3">
            <span className="block w-10 h-px bg-[#C9B99A]" />
            <span className="block w-1.5 h-1.5 rounded-full bg-[#B8975A]" />
            <span className="block w-10 h-px bg-[#C9B99A]" />
          </div>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product._id} {...product} />
          ))}
        </div>

        {/* View all CTA */}
        <div className="flex justify-center mt-10 md:mt-14">
          <Link
            href="/products"
            className="inline-flex items-center gap-3 font-sans text-[0.68rem] tracking-[0.15em] uppercase text-[#2C2C2C] border border-[#2C2C2C] hover:border-[#B8975A] hover:text-[#B8975A] px-8 py-3.5 transition-all duration-300"
          >
            View all pieces
            <span className="block w-4 h-px bg-current" />
          </Link>
        </div>

      </div>
    </section>
  )
}
