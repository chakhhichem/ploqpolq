"use client"

import { useState, useEffect } from "react"

const logos = [
  {
    src: "/images/logo-poiop-new.webp",
    alt: "POIOP - Luxury Brand Logo",
  },
  {
    src: "/images/logo-flame-fork-new.webp",
    alt: "Flame & Fork - Restaurant Logo",
  },
  {
    src: "/images/logo-sweet-moments-new.webp",
    alt: "Sweet Moments - Bakery Logo",
  },
  {
    src: "/images/logo-cheese-herbs.webp",
    alt: "Cheese & Herbs Squeeze - Food Brand Logo",
  },
  {
    src: "/images/logo-flame-flavor.webp",
    alt: "Flame & Flavor - Restaurant Logo",
  },
  {
    src: "/images/logo-slls.webp",
    alt: "SLLs - Modern Brand Logo",
  },
  {
    src: "/images/logo-diply.webp",
    alt: "diply - Tech Brand Logo",
  },
  {
    src: "/images/logo-saucy-pop.webp",
    alt: "Saucy Pop - Food Brand Logo",
  },
]

export default function LogoSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % logos.length)
    }, 1000) // Change every 1 second

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="mt-6 flex justify-center">
      <div className="relative w-48 h-32 rounded-xl overflow-hidden shadow-lg border border-accent/20">
        {logos.map((logo, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <img src={logo.src || "/placeholder.svg"} alt={logo.alt} className="w-full h-full object-cover" />
          </div>
        ))}

        {/* Subtle overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>

        {/* Dots indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
          {logos.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-accent shadow-lg" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
