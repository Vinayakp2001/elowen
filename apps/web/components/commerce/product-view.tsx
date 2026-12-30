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
  // The gallery image set currently shown — starts as the default product images
  const [activeImages, setActiveImages] = useState<GalleryImage[]>(images)
  const [activeImageIndex, setActiveImageIndex] = useState<number | undefined>(undefined)

  const optionNames = (product.options ?? []).map((o) => o.name)

  const variantKey = Object.entries(selectedOptions)
    .map(([, v]) => v.toLowerCase().replace(/\s+/g, "-"))
    .join("-")

  function handleOptionChange(name: string, value: string) {
    const updated = { ...selectedOptions, [name]: value }
    setSelectedOptions(updated)

    // Look up variant image set for the selected value
    // We check every option group's selected value in priority order
    // so whichever option has a variantImages entry wins
    const variantSets = product.variantImages ?? []

    // Find a match for the value just selected
    const match = variantSets.find(
      (v) => v.optionValue.toLowerCase().trim() === value.toLowerCase().trim()
    )

    if (match && match.images.length > 0) {
      // Swap the entire gallery to this variant's images and reset to first image
      setActiveImages(match.images)
      setActiveImageIndex(0)
    } else {
      // No variant images for this value — fall back to default gallery
      setActiveImages(images)
      setActiveImageIndex(0)
    }
  }

  // The image shown in the sticky bar tracks the first image of the active set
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
