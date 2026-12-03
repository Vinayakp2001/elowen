"use client"

import { useState } from "react"

interface NewsletterCaptureProps {
  headline?: string
}

export function NewsletterCapture({
  headline = "Join the Inner Circle",
}: NewsletterCaptureProps) {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setStatus("loading")
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/newsletter/subscribe`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      )
      if (res.ok) {
        setStatus("success")
        setEmail("")
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    /* Dark charcoal section — creates contrast rhythm against all the cream sections */
    <section className="w-full bg-[#2C2C2C] py-16 md:py-24">
      <div className="max-w-[600px] mx-auto px-6 text-center">

        {/* Top ornament */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="block w-10 h-px bg-[#B8975A]/50" />
          <span className="block w-1.5 h-1.5 rounded-full bg-[#B8975A]" />
          <span className="block w-10 h-px bg-[#B8975A]/50" />
        </div>

        <p className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-[#B8975A] mb-4">
          Exclusive Access
        </p>

        <h2 className="font-serif text-[2rem] md:text-[2.5rem] text-[#FDFAF5] leading-[1.15]">
          {headline}
        </h2>

        <p className="font-sans text-[0.8rem] text-[#8C7B6B] mt-4 leading-relaxed">
          Be the first to discover new collections, private events, and stories from the atelier.
        </p>

        {status === "success" ? (
          <div className="mt-10">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="block w-6 h-px bg-[#B8975A]" />
              <span className="font-sans text-[0.75rem] tracking-[0.1em] uppercase text-[#B8975A]">
                Thank you for joining
              </span>
              <span className="block w-6 h-px bg-[#B8975A]" />
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 flex flex-col sm:flex-row gap-0 border border-[#FDFAF5]/15 hover:border-[#B8975A]/40 transition-colors duration-300"
            aria-label="Newsletter signup"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              aria-label="Email address"
              className="flex-1 bg-transparent outline-none px-5 py-4 font-sans text-[0.875rem] text-[#FDFAF5] placeholder:text-[#8C7B6B]"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="font-sans text-[0.65rem] tracking-[0.15em] uppercase text-[#2C2C2C] bg-[#B8975A] hover:bg-[#D4B483] px-7 py-4 transition-colors duration-200 disabled:opacity-50 whitespace-nowrap"
            >
              {status === "loading" ? "..." : "Subscribe"}
            </button>
          </form>
        )}

        {status === "error" && (
          <p className="font-sans text-[0.7rem] text-red-400 mt-3">
            Something went wrong. Please try again.
          </p>
        )}

        <p className="font-sans text-[0.65rem] text-[#8C7B6B]/60 mt-5">
          No spam. Unsubscribe at any time.
        </p>

      </div>
    </section>
  )
}
