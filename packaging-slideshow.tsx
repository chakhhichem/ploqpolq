"use client"

import { useState, useEffect } from "react"

const packagingImages = [
  {
    src: "/images/packaging-kamir-bags-new.webp",
    alt: "KAMIR Food complete packaging system with shopping bags and food wrappers",
  },
  {
    src: "/images/packaging-kamir-cards-new.webp",
    alt: "KAMIR Food business cards in black and white with circular food logo",
  },
  {
    src: "/images/packaging-poiop-bottle-new.webp",
    alt: "POIOP cosmetic bottle with rose-gold cap and embossed logo",
  },
  {
    src: "/images/packaging-poiop-bags-new.webp",
    alt: "POIOP luxury packaging - rose-gold box and shopping bag with elegant branding",
  },
  {
    src: "/images/packaging-poiop-business-cards-new.webp",
    alt: "Premium POIOP business cards with rose-gold foil on dark marble",
  },
]

export default function PackagingSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % packagingImages.length)
    }, 2000) // 2 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="mt-6 bg-gradient-to-br from-accent/5 to-accent/10 rounded-xl p-4">
      <h4 className="text-sm font-semibold text-primary mb-3 text-center">Packaging & Branding Examples</h4>

      <div className="relative w-full h-48 rounded-lg overflow-hidden shadow-lg">
        {packagingImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <img src={image.src || "/placeholder.svg"} alt={image.alt} className="w-full h-full object-cover" />
          </div>
        ))}

        {/* Overlay gradient for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-3">
        {packagingImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex ? "bg-accent scale-125" : "bg-accent/30 hover:bg-accent/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
