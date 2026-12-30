"use client"

import { useState } from "react"
import { ProductGallery } from "@/components/commerce/product-gallery"
import { ProductInfoPanel } from "@/components/commerce/product-info-panel"
import { StickyCartBar } from "@/components/commerce/sticky-cart-bar"

interface ProductViewProps {
  images: { url: string; alt?: string }[]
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
    description?: Record<string, unknown>
    craftsmanship?: Record<string, unknown>
    images: Array<{ url: string; alt?: string }>
    category?: { title: string }
  }
}

export function ProductView({ images, title, product }: ProductViewProps) {
  // Shared option state — owned here so both the info panel and sticky bar stay in sync
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({})
  const [activeImageIndex, setActiveImageIndex] = useState<number | undefined>(undefined)

  const optionNames = (product.options ?? []).map((o) => o.name)

  const variantKey = Object.entries(selectedOptions)
    .map(([, v]) => v.toLowerCase().replace(/\s+/g, "-"))
    .join("-")

  function handleOptionChange(name: string, value: string) {
    setSelectedOptions((prev) => ({ ...prev, [name]: value }))

    // Drive gallery: first option group value index → image index
    const firstOption = product.options?.[0]
    if (firstOption && name === firstOption.name) {
      const idx = firstOption.values.indexOf(value)
      if (idx !== -1) setActiveImageIndex(idx)
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 md:items-start">
        <ProductGallery
          images={images}
          title={title}
          controlledIndex={activeImageIndex}
        />
        <div className="md:sticky md:top-24 md:max-h-[calc(100vh-7rem)] md:overflow-y-auto md:pr-2">
          <ProductInfoPanel
            product={product}
            selectedOptions={selectedOptions}
            onOptionChange={handleOptionChange}
          />
        </div>
      </div>

      {/* Sticky bar gets the live variantKey and selectedOptions — enforces same option rule */}
      <StickyCartBar
        item={{
          sku: product.sku,
          variantKey,
          productTitle: title,
          image: images[0]?.url ?? "",
          quantity: 1,
          unitPrice: product.price,
          maxQuantity: product.maxQuantity,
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
