"use client"

import { useState, useEffect } from "react"

const premiumImages = [
  {
    src: "/images/premium-retail-display.webp",
    alt: "Luxury Retail Store Design",
  },
  {
    src: "/images/premium-product-bottle.webp",
    alt: "Premium Product Packaging",
  },
  {
    src: "/images/premium-social-templates-new.webp",
    alt: "Social Media Templates & Brand Elements",
  },
  {
    src: "/images/premium-brand-guidelines-new.webp",
    alt: "Complete Brand Guidelines",
  },
  {
    src: "/images/premium-social-posts-new.webp",
    alt: "Social Media Marketing Content",
  },
  {
    src: "/images/premium-brand-catalog-new.webp",
    alt: "Professional Brand Catalog",
  },
  {
    src: "/images/premium-gift-box-new.webp",
    alt: "Luxury Gift Box Collection",
  },
  {
    src: "/images/premium-billboard-ad-new.webp",
    alt: "Large-Scale Outdoor Advertising",
  },
  {
    src: "/images/premium-logo-main-new.webp",
    alt: "Primary Brand Identity",
  },
  {
    src: "/images/premium-beauty-ad-new.webp",
    alt: "Professional Marketing Campaign",
  },
]

export default function PremiumSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % premiumImages.length)
    }, 1000) // 1 second interval as requested

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="mt-6">
      <div className="relative w-full h-48 bg-gradient-to-br from-accent/5 to-accent/10 rounded-xl overflow-hidden shadow-lg">
        {premiumImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <img src={image.src || "/placeholder.svg"} alt={image.alt} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        ))}

        {/* Slide indicators */}
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {premiumImages.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-white shadow-lg scale-125" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      <p className="text-xs text-center text-muted-foreground mt-3 font-medium">
        Complete Brand Identity & Marketing Materials
      </p>
    </div>
  )
}
