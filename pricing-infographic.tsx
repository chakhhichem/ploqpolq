"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Palette, Package, Share2, FileText, Star, Crown, Sparkles, ExternalLink, Instagram } from "lucide-react"
import LogoSlideshow from "./logo-slideshow"
import PackagingSlideshow from "./packaging-slideshow"
import PremiumSlideshow from "./premium-slideshow"
import LanguageToggle from "./language-toggle"
import ThemeToggle from "./theme-toggle"
import ProjectModal from "./project-modal"
import { useLanguage } from "./language-context"

export default function PricingInfographic() {
  const { t } = useLanguage()
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState({ name: "", price: "" })

  const packages = [
    {
      name: t("starterPackage"),
      price: "3,000–7,000 DZD",
      icon: <Palette className="w-8 h-8" />,
      features: [t("starterFeature1"), t("starterFeature2"), t("starterFeature3"), t("starterFeature4")],
      popular: false,
      showLogos: true,
    },
    {
      name: t("professionalPackage"),
      price: "10,000–15,000 DZD",
      icon: <Package className="w-8 h-8" />,
      features: [
        t("professionalFeature1"),
        t("professionalFeature2"),
        t("professionalFeature3"),
        t("professionalFeature4"),
        t("professionalFeature5"),
      ],
      popular: false,
      showPackaging: true,
    },
    {
      name: t("premiumPackage"),
      subtitle: t("fullBranding"),
      price: "18,000–30,000 DZD",
      icon: <Crown className="w-8 h-8" />,
      features: [
        t("premiumFeature1"),
        t("premiumFeature2"),
        t("premiumFeature3"),
        t("premiumFeature4"),
        t("premiumFeature5"),
        t("premiumFeature6"),
      ],
      popular: true,
      showPremium: true,
    },
  ]

  const addOns = [
    { name: t("additionalPackage"), price: "4,000–6,000 DZD", icon: <Package className="w-5 h-5" /> },
    { name: t("extraMockups"), price: t("extraMockupsPrice"), icon: <Sparkles className="w-5 h-5" /> },
    { name: t("expandedBrandBook"), price: "5,000–8,000 DZD", icon: <FileText className="w-5 h-5" /> },
    { name: t("socialMediaPack"), price: "3,000–6,000 DZD", icon: <Share2 className="w-5 h-5" /> },
    { name: t("stockPhotos"), price: t("onRequest"), icon: <Star className="w-5 h-5" /> },
  ]

  // Function to handle package card clicks and open modal
  const handlePackageClick = (packageName: string, packagePrice: string) => {
    setSelectedPackage({ name: packageName, price: packagePrice })
    setModalOpen(true)
  }

  return (
    <div className="max-w-6xl mx-auto p-8 bg-gradient-to-br from-background via-muted/20 to-background min-h-screen">
      {/* Header Section */}
      <div className="text-center mb-16">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto mb-6 relative">
            <img
              src="/images/hichem-profile.png"
              alt="Hichem Profile"
              className="w-full h-full object-cover rounded-full shadow-2xl ring-4 ring-accent/20"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-transparent via-transparent to-accent/10"></div>
          </div>
        </div>

        <div className="inline-flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/80 rounded-xl flex items-center justify-center shadow-lg">
            <Palette className="w-6 h-6 text-accent-foreground" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {t("title")}
          </h1>
        </div>

        <LanguageToggle />

        <ThemeToggle />

        <h2 className="text-2xl font-semibold text-primary mb-6">{t("subtitle")}</h2>

        <div className="max-w-4xl mx-auto bg-card/50 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-accent/20">
          <p className="text-lg leading-relaxed text-muted-foreground text-balance">{t("intro")}</p>

          <div className="flex items-center justify-center gap-4 mt-8">
            <a
              href="https://www.behance.net/hichemhichem15"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <ExternalLink className="w-4 h-4" />
              Portfolio
            </a>

            <a
              href="https://www.instagram.com/ploqpolq?igsh=MXNpYjJ5enIwNmpoaA=="
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Packages */}
      <div className="mb-16">
        <h3 className="text-3xl font-bold text-center mb-12 text-primary">{t("mainPackages")}</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <Card
              key={index}
              onClick={() => handlePackageClick(pkg.name, pkg.price)}
              className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer ${
                pkg.popular
                  ? "ring-2 ring-accent shadow-2xl scale-105 bg-gradient-to-br from-card to-accent/5"
                  : "hover:ring-1 hover:ring-accent/50 bg-card/80 backdrop-blur-sm"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-accent to-accent/80 text-accent-foreground px-4 py-1 text-sm font-semibold shadow-lg">
                    {t("recommended")}
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-4">
                <div
                  className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                    pkg.popular
                      ? "bg-gradient-to-br from-accent to-accent/80 text-accent-foreground shadow-lg"
                      : "bg-gradient-to-br from-primary/10 to-accent/10 text-primary"
                  }`}
                >
                  {pkg.icon}
                </div>
                <CardTitle className="text-xl font-bold text-primary mb-2">{pkg.name}</CardTitle>
                {pkg.subtitle && <p className="text-sm text-accent font-medium">{pkg.subtitle}</p>}
                <div className="mt-4">
                  <span className="text-3xl font-bold bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent">
                    {pkg.price}
                  </span>
                </div>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                {pkg.showLogos && <LogoSlideshow />}
                {pkg.showPackaging && <PackagingSlideshow />}
                {pkg.showPremium && <PremiumSlideshow />}

                <div className="mt-6">
                  <Button
                    onClick={(e) => {
                      e.stopPropagation()
                      handlePackageClick(pkg.name, pkg.price)
                    }}
                    className="w-full bg-gradient-to-r from-accent to-accent/80 hover:shadow-lg transition-all"
                  >
                    {t("choose")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Add-ons Section */}
      <div className="mb-16">
        <h3 className="text-3xl font-bold text-center mb-12 text-primary">{t("addOns")}</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {addOns.map((addon, index) => (
            <Card
              key={index}
              className="bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-accent/10"
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent/20 to-accent/10 rounded-lg flex items-center justify-center">
                    {addon.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-primary text-sm leading-tight">{addon.name}</h4>
                  </div>
                </div>
                <p className="text-accent font-bold text-lg">{addon.price}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Footer Notes */}
      <div className="bg-gradient-to-r from-primary to-primary/90 rounded-2xl p-8 text-center shadow-2xl">
        <h3 className="text-2xl font-bold text-primary-foreground mb-6">{t("importantNotes")}</h3>
        <div className="grid md:grid-cols-2 gap-6 text-primary-foreground/90">
          <div className="space-y-3">
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <Check className="w-5 h-5 text-accent" />
              <span>{t("upfrontPayment")}</span>
            </div>
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <Check className="w-5 h-5 text-accent" />
              <span>{t("finalFiles")}</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <Check className="w-5 h-5 text-accent" />
              <span>{t("freeRevisions")}</span>
            </div>
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <Check className="w-5 h-5 text-accent" />
              <span>{t("extraFees")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        packageName={selectedPackage.name}
        packagePrice={selectedPackage.price}
      />
    </div>
  )
}
