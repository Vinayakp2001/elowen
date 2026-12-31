"use client"

import { useState } from "react"
import { ProductGallery } from "@/components/commerce/product-gallery"
import { ProductInfoPanel } from "@/components/commerce/product-info-panel"
import { StickyCartBar } from "@/components/commerce/sticky-cart-bar"

interface GalleryImage {
  url: string
  alt?: string
}

interface VariantImageSet {
  optionValue: string
  images: GalleryImage[]
  maxQuantity?: number
}

interface ProductViewProps {
  images: GalleryImage[]
  title: string
  product: {
    _id: string
    title: string
    sku: string
    price: number
    compareAtPrice?: number
    inStock: boolean
    isNew?: boolean
    maxQuantity?: number
    materials?: string[]
    options?: Array<{ name: string; values: string[] }>
    variantImages?: VariantImageSet[]
    description?: Record<string, unknown>
    craftsmanship?: Record<string, unknown>
    images: GalleryImage[]
    category?: { title: string }
  }
}

export function ProductView({ images, title, product }: ProductViewProps) {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({})
  const [activeImages, setActiveImages] = useState<GalleryImage[]>(images)
  const [activeImageIndex, setActiveImageIndex] = useState<number | undefined>(undefined)
  // Tracks the maxQuantity of the currently selected variant (undefined = fall back to product level)
  const [activeVariantMaxQty, setActiveVariantMaxQty] = useState<number | undefined>(undefined)

  const optionNames = (product.options ?? []).map((o) => o.name)

  const variantKey = Object.entries(selectedOptions)
    .map(([, v]) => v.toLowerCase().replace(/\s+/g, "-"))
    .join("-")

  // Resolved max quantity: variant-level → product-level → site default (handled in cart store)
  const resolvedMaxQty = activeVariantMaxQty ?? product.maxQuantity

  function handleOptionChange(name: string, value: string) {
    setSelectedOptions((prev) => ({ ...prev, [name]: value }))

    const variantSets = product.variantImages ?? []
    const match = variantSets.find(
      (v) => v.optionValue.toLowerCase().trim() === value.toLowerCase().trim()
    )

    if (match && match.images.length > 0) {
      setActiveImages(match.images)
      setActiveImageIndex(0)
      setActiveVariantMaxQty(match.maxQuantity)
    } else {
      setActiveImages(images)
      setActiveImageIndex(0)
      setActiveVariantMaxQty(undefined)
    }
  }

  const heroImage = activeImages[0]?.url ?? ""

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 md:items-start">
        <ProductGallery
          images={activeImages}
          title={title}
          controlledIndex={activeImageIndex}
        />
        <div className="md:sticky md:top-24 md:max-h-[calc(100vh-7rem)] md:overflow-y-auto md:pr-2">
          <ProductInfoPanel
            product={product}
            selectedOptions={selectedOptions}
            onOptionChange={handleOptionChange}
            resolvedMaxQty={resolvedMaxQty}
          />
        </div>
      </div>

      <StickyCartBar
        item={{
          sku: product.sku,
          variantKey,
          productTitle: title,
          image: heroImage,
          quantity: 1,
          unitPrice: product.price,
          maxQuantity: resolvedMaxQty,
        }}
        inStock={product.inStock}
        productTitle={title}
        price={product.price}
        requiredOptions={optionNames}
        selectedOptions={selectedOptions}
      />
    </>
  )
}
