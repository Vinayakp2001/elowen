"use client"

import React, { useEffect, useState } from "react"
import { useFormFields } from "@payloadcms/ui"

/**
 * Admin-only, display-only preview of how the category card image will be
 * cropped in the circular card on the homepage. Mirrors the crop rule used in
 * `components/content/featured-categories.tsx`: object-cover with
 * object-position driven by the media's focal point (fallback 50% 50%).
 *
 * Reads the currently-selected `image` media id from live form state
 * (updates before save), resolves it to a URL + focal point via Payload REST,
 * and renders it inside a circular card frame. Display-only, never writes.
 */
export function CategoryCardPreview() {
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [focal, setFocal] = useState<{ x: number; y: number } | null>(null)
  const [fetchFailed, setFetchFailed] = useState(false)

  // Subscribe to the live value of the `image` field (the media document id).
  const mediaId = useFormFields(([fields]) => {
    const v = fields?.["image"]?.value
    return typeof v === "object" && v !== null ? (v as { id?: string | number }).id : v
  }) as string | number | undefined | null

  useEffect(() => {
    let cancelled = false

    if (mediaId === undefined || mediaId === null || mediaId === "") {
      setImageUrl(null)
      setFocal(null)
      setFetchFailed(false)
      return
    }

    setFetchFailed(false)
    fetch(`/api/media/${mediaId}?depth=0`)
      .then((r) => {
        if (!r.ok) throw new Error("media fetch failed")
        return r.json()
      })
      .then((doc) => {
        if (cancelled) return
        setImageUrl(typeof doc?.url === "string" ? doc.url : null)
        setFocal(
          typeof doc?.focalX === "number" && typeof doc?.focalY === "number"
            ? { x: doc.focalX, y: doc.focalY }
            : null,
        )
      })
      .catch(() => {
        if (cancelled) return
        setImageUrl(null)
        setFocal(null)
        setFetchFailed(true)
      })

    return () => {
      cancelled = true
    }
  }, [mediaId])

  const objectPosition = focal ? `${focal.x}% ${focal.y}%` : "50% 50%"

  return (
    <div style={{ marginTop: "8px", marginBottom: "16px" }}>
      <div
        style={{
          fontSize: "0.8rem",
          color: "var(--theme-elevation-400)",
          marginBottom: "12px",
        }}
      >
        Card preview — how this image will appear in the category row:
      </div>

      {/* Card frame — matches the circular card on the storefront */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: "24px" }}>
        {/* Circle variant (shown on storefront) */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: "50%",
              overflow: "hidden",
              background: "var(--theme-elevation-100)",
              border: "1px solid var(--theme-elevation-200)",
              flexShrink: 0,
            }}
          >
            {imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageUrl}
                alt="Category card preview"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition,
                }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.65rem",
                  color: "var(--theme-elevation-400)",
                  textAlign: "center",
                  padding: "8px",
                }}
              >
                {fetchFailed ? "Unavailable" : "No image"}
              </div>
            )}
          </div>
          <span style={{ fontSize: "0.7rem", color: "var(--theme-elevation-500)" }}>Circle</span>
        </div>

        {/* Square variant (fallback / desktop) */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: "8px",
              overflow: "hidden",
              background: "var(--theme-elevation-100)",
              border: "1px solid var(--theme-elevation-200)",
              flexShrink: 0,
            }}
          >
            {imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageUrl}
                alt="Category card preview square"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition,
                }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.65rem",
                  color: "var(--theme-elevation-400)",
                  textAlign: "center",
                  padding: "8px",
                }}
              >
                {fetchFailed ? "Unavailable" : "No image"}
              </div>
            )}
          </div>
          <span style={{ fontSize: "0.7rem", color: "var(--theme-elevation-500)" }}>Square</span>
        </div>
      </div>

      <p
        style={{
          fontSize: "0.75rem",
          color: "var(--theme-elevation-400)",
          marginTop: "12px",
          maxWidth: 360,
        }}
      >
        Tip: drag the focal point crosshair onto the jewelry piece after uploading.
        Both previews above crop around that point so the subject stays centred.
        No focal point set = centred (50% 50%).
      </p>
    </div>
  )
}
