import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getProductBySlug } from "@/lib/payload/queries"
import { absoluteUrl, defaultOgImage, productDescription } from "@/lib/seo"
import { ProductView } from "@/components/commerce/product-view"
import { RelatedProducts } from "@/components/commerce/related-products"
import { StickyCartBar } from "@/components/commerce/sticky-cart-bar"

export const revalidate = 60

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug).catch(() => null)
  if (!product) return {}

  const title = product.title ?? ""
  const materials: string[] = product.materials ?? []
  const description = productDescription(title, materials)

  const firstImage = product.images?.[0]?.url
  const ogImage = firstImage
    ? { url: absoluteUrl(firstImage), width: 1200, height: 900, alt: `${title} — Elowen Fine Jewelry` }
    : defaultOgImage()

  return {
    title: `${title} — Elowen Fine Jewelry`,
    description,
    alternates: {
      canonical: `/products/${slug}`,
    },
    openGraph: {
      title: `${title} — Elowen Fine Jewelry`,
      description,
      images: [ogImage],
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = await getProductBySlug(slug).catch(() => null)
  if (!product) notFound()

  // Gallery expects { url, alt } directly — product.images already has this shape
  const images: { url: string; alt?: string }[] = (product.images ?? []).filter(
    (img: { url: string; alt?: string }) => !!img.url
  )

  // Required fields are guaranteed to exist after notFound() check above
  const title = product.title ?? ""
  const sku = product.sku ?? ""
  const price = product.price ?? 0
  const inStock = product.inStock ?? false

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: title,
    image: images.map((i) => absoluteUrl(i.url)),
    description: productDescription(title, product.materials ?? []),
    sku,
    brand: { "@type": "Brand", name: "Elowen" },
    offers: {
      "@type": "Offer",
      price,
      priceCurrency: "INR",
      availability: inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: absoluteUrl(`/products/${slug}`),
      seller: { "@type": "Organization", name: "Elowen" },
    },
  }

  // BreadcrumbList: Home → {Category or Shop All} → {Product}
  const category = product.category
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/"),
      },
      category
        ? {
            "@type": "ListItem",
            position: 2,
            name: category.title,
            item: absoluteUrl(`/nav/${category.slug.current}`),
          }
        : {
            "@type": "ListItem",
            position: 2,
            name: "Shop All",
            item: absoluteUrl("/products"),
          },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: absoluteUrl(`/products/${slug}`),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="pt-16 pb-24 md:pb-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-6 md:py-10">
          <ProductView
            images={images}
            title={title}
            product={{ ...product, _id: product._id ?? "", title, sku, price, inStock, images }}
          />
        </div>

        {product.related?.length > 0 && (
          <RelatedProducts products={product.related} />
        )}
      </div>

      <StickyCartBar
        item={{
          sku,
          variantKey: "",
          productTitle: title,
          image: images[0]?.url ?? "",
          quantity: 1,
          unitPrice: price,
        }}
        inStock={inStock}
        productTitle={title}
        price={price}
      />
    </>
  )
}
