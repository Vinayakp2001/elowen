"use client"

import { useState } from "react"
import { ProductGallery } from "@/components/commerce/product-gallery"
import { ProductInfoPanel } from "@/components/commerce/product-info-panel"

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
    materials?: string[]
    options?: Array<{ name: string; values: string[] }>
    description?: Record<string, unknown>
    craftsmanship?: Record<string, unknown>
    images: Array<{ url: string; alt?: string }>
    category?: { title: string }
  }
}

export function ProductView({ images, title, product }: ProductViewProps) {
  const [activeImageIndex, setActiveImageIndex] = useState<number | undefined>(undefined)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 md:items-start">
      <ProductGallery
        images={images}
        title={title}
        controlledIndex={activeImageIndex}
      />
      <div className="md:sticky md:top-24 md:max-h-[calc(100vh-7rem)] md:overflow-y-auto md:pr-2">
        <ProductInfoPanel
          product={product}
          onImageIndexChange={setActiveImageIndex}
        />
      </div>
    </div>
  )
}
