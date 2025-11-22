"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Check,
  Upload,
  Download,
  FileText,
  Loader2,
  X,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Instagram,
  AlertTriangle,
} from "lucide-react"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"
import { useLanguage } from "./language-context"

interface ProjectModalProps {
  isOpen: boolean
  onClose: () => void
  packageName: string
  packagePrice: string
}

interface FormData {
  businessName: string
  industry: string
  hasLogo: string
  mainGoal: string
  preferredColors: string
  designStyle: string
  typeOfWork: string[]
  numLogos: number
  numMockups: number
  numCards: number
  targetAudience: string
  country: string
  deliverableFormats: string[]
  deadline: string
  projectDetails: string
  referenceImages: File[]
}

export default function ProjectModal({ isOpen, onClose, packageName, packagePrice }: ProjectModalProps) {
  const { t, language } = useLanguage()

  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 4

  const [localPackageName, setLocalPackageName] = useState(packageName)
  const [localPackagePrice, setLocalPackagePrice] = useState(packagePrice)

  const [upgradePopup, setUpgradePopup] = useState<{ show: boolean; targetPackage: string; feature: string }>({
    show: false,
    targetPackage: "",
    feature: "",
  })
  const [dateErrorPopup, setDateErrorPopup] = useState<{ show: boolean; message: string } | null>(null)
  const [imageErrorPopup, setImageErrorPopup] = useState<{ show: boolean; message: string }>({
    show: false,
    message: "",
  })
  const [imagePreviews, setImagePreviews] = useState<string[]>([])

  const [formData, setFormData] = useState<FormData>({
    businessName: "",
    industry: "",
    hasLogo: "",
    mainGoal: "",
    preferredColors: "",
    designStyle: "",
    typeOfWork: [],
    numLogos: 1,
    numMockups: 0,
    numCards: 0,
    targetAudience: "",
    country: "",
    deliverableFormats: [],
    deadline: "",
    projectDetails: "",
    referenceImages: [],
  })

  useEffect(() => {
    const generatePreviews = async () => {
      const promises = formData.referenceImages.map((file) => {
        return new Promise<string>((resolve, reject) => {
          const reader = new FileReader()
          reader.onloadend = () => resolve(reader.result as string)
          reader.onerror = reject
          reader.readAsDataURL(file)
        })
      })

      try {
        const results = await Promise.all(promises)
        setImagePreviews(results)
      } catch (error) {
        console.error("Error generating image previews:", error)
      }
    }

    if (formData.referenceImages.length > 0) {
      generatePreviews()
    } else {
      setImagePreviews([])
    }
  }, [formData.referenceImages])

  useEffect(() => {
    if (isOpen) {
      setLocalPackageName(packageName)
      setLocalPackagePrice(packagePrice)
    }
  }, [isOpen, packageName, packagePrice])

  useEffect(() => {
    if (!isOpen) return

    if (localPackageName === t("starterPackage")) {
      setFormData((prev) => ({
        ...prev,
        typeOfWork: [t("logoOnly")],
      }))
    } else if (localPackageName === t("professionalPackage")) {
      setFormData((prev) => ({
        ...prev,
        typeOfWork: [t("logoOnly"), t("addBusinessCard"), t("addMockups")],
      }))
    }
    // Premium allows free selection, so we don't force reset, or maybe we should?
    // The prompt says "All options can be selected freely", implying no restrictions, but doesn't explicitly say "pre-select".
    // However, if upgrading from Professional to Premium, we might want to keep existing selections.
  }, [localPackageName, isOpen, t])

  useEffect(() => {
    if (imageErrorPopup.show) {
      const timer = setTimeout(() => {
        setImageErrorPopup({ show: false, message: "" })
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [imageErrorPopup.show])

  const [isGenerating, setIsGenerating] = useState(false)
  const [showThankYou, setShowThankYou] = useState(false)
  const [showProjectDetails, setShowProjectDetails] = useState(true)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const summaryRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {}

    if (step === 1) {
      if (!formData.businessName.trim()) newErrors.businessName = t("businessNameRequired")
      if (!formData.industry.trim()) newErrors.industry = t("industryRequired")
      if (!formData.hasLogo) newErrors.hasLogo = t("hasLogoRequired")
    } else if (step === 2) {
      if (!formData.mainGoal.trim()) newErrors.mainGoal = t("mainGoalRequired")
    } else if (step === 4) {
      if (!formData.projectDetails.trim()) newErrors.projectDetails = t("projectDetailsRequired")
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.businessName.trim()) newErrors.businessName = t("businessNameRequired")
    if (!formData.industry.trim()) newErrors.industry = t("industryRequired")
    if (!formData.hasLogo) newErrors.hasLogo = t("hasLogoRequired")
    if (!formData.mainGoal.trim()) newErrors.mainGoal = t("mainGoalRequired")
    if (!formData.projectDetails.trim()) newErrors.projectDetails = t("projectDetailsRequired")

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const handleCheckboxChange = (field: "typeOfWork" | "deliverableFormats", value: string, checked: boolean) => {
    if (field === "typeOfWork" && checked) {
      if (localPackageName === t("starterPackage")) {
        if (value === t("addMockups")) {
          setUpgradePopup({ show: true, targetPackage: t("professionalPackage"), feature: value })
          return
        }
        if (value === t("addSocialMedia")) {
          setUpgradePopup({ show: true, targetPackage: t("premiumPackage"), feature: value })
          return
        }
      } else if (localPackageName === t("professionalPackage")) {
        if (value === t("addSocialMedia")) {
          setUpgradePopup({ show: true, targetPackage: t("premiumPackage"), feature: value })
          return
        }
      }
    }

    setFormData((prev) => ({
      ...prev,
      [field]: checked ? [...prev[field], value] : prev[field].filter((item) => item !== value),
    }))
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const currentCount = formData.referenceImages.length

    if (currentCount + files.length > 4) {
      setImageErrorPopup({ show: true, message: t("maxImagesReached") })
      // Only add files that fit within the limit
      const remainingSlots = 4 - currentCount
      if (remainingSlots > 0) {
        const filesToAdd = files.slice(0, remainingSlots)
        setFormData((prev) => ({ ...prev, referenceImages: [...prev.referenceImages, ...filesToAdd] }))
      }
    } else {
      setFormData((prev) => ({ ...prev, referenceImages: [...prev.referenceImages, ...files] }))
    }

    // Reset input value to allow selecting the same file again if needed
    if (e.target) {
      e.target.value = ""
    }
  }

  const removeFile = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      referenceImages: prev.referenceImages.filter((_, i) => i !== index),
    }))
  }

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps))
    }
  }

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const generatePDFAndPNG = async () => {
    if (!summaryRef.current) return

    setIsGenerating(true)

    try {
      // The summaryRef content is rendered based on state, so we need to make sure the render uses localPackageName

      // Generate PNG
      const canvas = await html2canvas(summaryRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
      })

      // Download PNG
      const pngUrl = canvas.toDataURL("image/png")
      const pngLink = document.createElement("a")
      pngLink.download = `order-${Date.now()}.png`
      pngLink.href = pngUrl
      pngLink.click()

      // Generate PDF
      const pdf = new jsPDF("p", "mm", "a4")
      const imgWidth = 190
      const imgHeight = (canvas.height * imgWidth) / canvas.width

      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 10, 10, imgWidth, imgHeight)
      pdf.save(`order-${Date.now()}.pdf`)

      // Show thank you animation
      setShowThankYou(true)
    } catch (error) {
      console.error("Error generating files:", error)
      alert(t("errorGenerating"))
    } finally {
      setIsGenerating(false)
    }
  }

  const confirmUpgrade = () => {
    if (!upgradePopup) return

    if (upgradePopup.targetPackage === t("professionalPackage")) {
      setLocalPackageName(t("professionalPackage"))
      setLocalPackagePrice("10,000–15,000 DZD") // Hardcoded price from pricing component
      // The useEffect will handle pre-selection, but we also want to ensure the clicked feature is added if it's not in the default set
      // Actually, the useEffect sets the defaults for Professional which INCLUDES Mockups.
      // So we don't need to manually add it here, the useEffect will do it.
    } else if (upgradePopup.targetPackage === t("premiumPackage")) {
      setLocalPackageName(t("premiumPackage"))
      setLocalPackagePrice("18,000–30,000 DZD") // Hardcoded price
      // Premium doesn't have auto-select in useEffect, so we should add the feature manually + keep existing
      setFormData((prev) => ({
        ...prev,
        typeOfWork: [...prev.typeOfWork, upgradePopup.feature],
      }))
    }

    setUpgradePopup(null)
  }

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = e.target.value
    if (!date) {
      handleInputChange("deadline", date)
      return
    }

    const selectedDate = new Date(date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    // Calculate difference in days
    const diffTime = selectedDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (localPackageName === t("professionalPackage")) {
      if (diffDays < 2) {
        setDateErrorPopup({ show: true, message: t("dateErrorText") })
        setTimeout(() => {
          setDateErrorPopup((prev) => (prev?.show ? null : prev))
        }, 10000)
        return
      }
    } else if (localPackageName === t("premiumPackage")) {
      if (diffDays < 3) {
        setDateErrorPopup({ show: true, message: t("premiumDateErrorText") })
        return
      }
    }

    handleInputChange("deadline", date)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsGenerating(true)

    await generatePDFAndPNG()

    setShowProjectDetails(false)

    setTimeout(() => {
      setShowThankYou(true)
      setIsGenerating(false)
    }, 2000)
  }

  const resetForm = () => {
    setFormData({
      businessName: "",
      industry: "",
      hasLogo: "",
      mainGoal: "",
      preferredColors: "",
      designStyle: "",
      typeOfWork: [],
      numLogos: 1,
      numMockups: 0,
      numCards: 0,
      targetAudience: "",
      country: "",
      deliverableFormats: [],
      deadline: "",
      projectDetails: "",
      referenceImages: [],
    })
    setErrors({})
    setShowProjectDetails(true)
    setCurrentStep(1)
  }

  const handleThankYouClose = () => {
    setShowThankYou(false)
    onClose()
    resetForm()
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold text-primary">{t("businessInformation")}</h3>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="businessName" className="text-base">
                    {t("businessName")} <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="businessName"
                    value={formData.businessName}
                    onChange={(e) => handleInputChange("businessName", e.target.value)}
                    className={`mt-2 ${errors.businessName ? "border-red-500" : ""}`}
                    placeholder="e.g., Acme Corporation"
                  />
                  {errors.businessName && <p className="text-red-500 text-sm mt-1">{errors.businessName}</p>}
                </div>

                <div>
                  <Label htmlFor="industry" className="text-base">
                    {t("industry")} <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="industry"
                    value={formData.industry}
                    onChange={(e) => handleInputChange("industry", e.target.value)}
                    className={`mt-2 ${errors.industry ? "border-red-500" : ""}`}
                    placeholder="e.g., Food & Beverage, Technology"
                  />
                  {errors.industry && <p className="text-red-500 text-sm mt-1">{errors.industry}</p>}
                </div>
              </div>

              <div>
                <Label className="text-base">
                  {t("hasLogo")} <span className="text-red-500">*</span>
                </Label>
                <RadioGroup
                  value={formData.hasLogo}
                  onValueChange={(value) => handleInputChange("hasLogo", value)}
                  className="flex gap-6 mt-3"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="logo-yes" />
                    <Label htmlFor="logo-yes" className="cursor-pointer">
                      {t("yes")}
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="logo-no" />
                    <Label htmlFor="logo-no" className="cursor-pointer">
                      {t("no")}
                    </Label>
                  </div>
                </RadioGroup>
                {errors.hasLogo && <p className="text-red-500 text-sm mt-1">{errors.hasLogo}</p>}
              </div>
            </CardContent>
          </Card>
        )

      case 2:
        return (
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold text-primary">{t("designRequirements")}</h3>

              <div>
                <Label htmlFor="mainGoal" className="text-base">
                  {t("mainGoal")} <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="mainGoal"
                  value={formData.mainGoal}
                  onChange={(e) => handleInputChange("mainGoal", e.target.value)}
                  className={`mt-2 ${errors.mainGoal ? "border-red-500" : ""}`}
                  rows={4}
                  placeholder="Describe the main purpose and goals of your design project..."
                />
                {errors.mainGoal && <p className="text-red-500 text-sm mt-1">{errors.mainGoal}</p>}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="preferredColors" className="text-base">
                    {t("preferredColors")}
                  </Label>
                  <Input
                    id="preferredColors"
                    value={formData.preferredColors}
                    onChange={(e) => handleInputChange("preferredColors", e.target.value)}
                    className="mt-2"
                    placeholder="e.g., Blue and gold, Earth tones"
                  />
                </div>

                <div>
                  <Label htmlFor="designStyle" className="text-base">
                    {t("designStyle")}
                  </Label>
                  <Select
                    value={formData.designStyle}
                    onValueChange={(value) => handleInputChange("designStyle", value)}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select a style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="minimalist">{t("minimalist")}</SelectItem>
                      <SelectItem value="luxury">{t("luxury")}</SelectItem>
                      <SelectItem value="modern">{t("modern")}</SelectItem>
                      <SelectItem value="traditional">{t("traditional")}</SelectItem>
                      <SelectItem value="other">{t("other")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label className="text-base">
                  {t("uploadImages")} <span className="text-muted-foreground text-sm">(Max 4)</span>
                </Label>
                <div className="mt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-24 border-2 border-dashed hover:border-accent transition-colors"
                    disabled={formData.referenceImages.length >= 4}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Upload className="w-6 h-6" />
                      <span className="text-sm">
                        {formData.referenceImages.length >= 4 ? t("limitReached") : t("uploadImages")}
                      </span>
                    </div>
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>

                {formData.referenceImages.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
                    {formData.referenceImages.map((file, index) => (
                      <div key={index} className="relative group">
                        <div className="aspect-square bg-muted rounded-lg overflow-hidden border-2 border-border">
                          <img
                            src={URL.createObjectURL(file) || "/placeholder.svg"}
                            alt={file.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          className="absolute -top-2 -right-2 w-7 h-7 p-0 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => removeFile(index)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                        <p className="text-xs text-center mt-1 truncate px-1">{file.name}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )

      case 3:
        return (
          <Card>
            <CardContent className="p-6 space-y-6">
              <h3 className="text-lg font-semibold text-primary">{t("workSpecifications")}</h3>

              <div className="space-y-4">
                <Label className="text-base font-semibold">{t("typeOfWork")}</Label>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    { key: "logoOnly", label: t("logoOnly") },
                    { key: "addMockups", label: t("addMockups") },
                    { key: "addBusinessCard", label: t("addBusinessCard") },
                    { key: "addSocialMedia", label: t("addSocialMedia") },
                  ].map((type) => (
                    <div
                      key={type.key}
                      className="flex items-center space-x-3 p-3 rounded-lg border-2 border-border hover:border-accent transition-colors"
                    >
                      <Checkbox
                        id={type.key}
                        checked={formData.typeOfWork.includes(type.label)}
                        onCheckedChange={(checked) =>
                          handleCheckboxChange("typeOfWork", type.label, checked as boolean)
                        }
                      />
                      <Label htmlFor={type.key} className="cursor-pointer flex-1">
                        {type.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-base font-semibold">Quantity Requirements</Label>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="numLogos" className="text-sm">
                      {t("numberOfLogos")}
                    </Label>
                    <Input
                      id="numLogos"
                      type="number"
                      min="0"
                      value={formData.numLogos}
                      onChange={(e) => handleInputChange("numLogos", Number.parseInt(e.target.value) || 0)}
                      className="text-center text-lg font-semibold"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="numMockups" className="text-sm">
                      {t("numberOfMockups")}
                    </Label>
                    <Input
                      id="numMockups"
                      type="number"
                      min="0"
                      value={formData.numMockups}
                      onChange={(e) => handleInputChange("numMockups", Number.parseInt(e.target.value) || 0)}
                      className="text-center text-lg font-semibold"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="numCards" className="text-sm">
                      {t("numberOfCards")}
                    </Label>
                    <Input
                      id="numCards"
                      type="number"
                      min="0"
                      value={formData.numCards}
                      onChange={(e) => handleInputChange("numCards", Number.parseInt(e.target.value) || 0)}
                      className="text-center text-lg font-semibold"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-base font-semibold">{t("deliverableFormats")}</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {["PNG", "PDF", "AI", "EPS"].map((format) => (
                    <div
                      key={format}
                      className="flex items-center space-x-3 p-3 rounded-lg border-2 border-border hover:border-accent transition-colors"
                    >
                      <Checkbox
                        id={format}
                        checked={formData.deliverableFormats.includes(format)}
                        onCheckedChange={(checked) =>
                          handleCheckboxChange("deliverableFormats", format, checked as boolean)
                        }
                      />
                      <Label htmlFor={format} className="cursor-pointer flex-1 font-semibold">
                        {format}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )

      case 4:
        return (
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold text-primary">{t("additionalInformation")}</h3>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="targetAudience" className="text-base">
                    {t("targetAudience")}
                  </Label>
                  <Input
                    id="targetAudience"
                    value={formData.targetAudience}
                    onChange={(e) => handleInputChange("targetAudience", e.target.value)}
                    className="mt-2"
                    placeholder="e.g., Young professionals, Families"
                  />
                </div>

                <div>
                  <Label htmlFor="country" className="text-base">
                    {t("country")}
                  </Label>
                  <Input
                    id="country"
                    value={formData.country}
                    onChange={(e) => handleInputChange("country", e.target.value)}
                    className="mt-2"
                    placeholder="e.g., Algeria, France"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="deadline" className="text-base">
                  {t("deadline")}
                </Label>
                <Input
                  id="deadline"
                  type="date"
                  value={formData.deadline}
                  onChange={handleDateChange} // Use custom handler
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="projectDetails" className="text-base">
                  {t("projectDetailsText")} <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="projectDetails"
                  value={formData.projectDetails}
                  onChange={(e) => handleInputChange("projectDetails", e.target.value)}
                  className={`mt-2 ${errors.projectDetails ? "border-red-500" : ""}`}
                  rows={6}
                  placeholder="Please provide any additional details about your project, special requirements, preferences, or anything else we should know..."
                />
                {errors.projectDetails && <p className="text-red-500 text-sm mt-1">{errors.projectDetails}</p>}
              </div>
            </CardContent>
          </Card>
        )

      default:
        return null
    }
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className={`max-w-4xl max-h-[90vh] overflow-y-auto ${language === "ar" ? "rtl" : "ltr"}`}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center">
              {t("projectDetails")} - {localPackageName} {/* Use localPackageName */}
            </DialogTitle>
            <div className="text-center">
              <Badge variant="secondary" className="text-lg px-4 py-1">
                {localPackagePrice} {/* Use localPackagePrice */}
              </Badge>
            </div>
            {showProjectDetails && (
              <>
                <div className="flex items-center justify-center gap-2 mt-4">
                  <span className="text-sm text-muted-foreground">
                    {t("step")} {currentStep} {t("of")} {totalSteps}
                  </span>
                </div>
                <div className="flex gap-2 mt-2">
                  {Array.from({ length: totalSteps }).map((_, index) => (
                    <div
                      key={index}
                      className={`h-2 flex-1 rounded-full transition-colors ${
                        index + 1 <= currentStep ? "bg-accent" : "bg-muted"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </DialogHeader>

          {showProjectDetails ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: language === "ar" ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: language === "ar" ? 20 : -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {renderStepContent()}
                </motion.div>
              </AnimatePresence>

              <div className="sticky bottom-0 bg-background p-4 border-t flex gap-3">
                {currentStep > 1 && (
                  <Button type="button" variant="outline" onClick={handlePrevious} className="flex-1 bg-transparent">
                    {language === "ar" ? (
                      <ChevronRight className="w-4 h-4 mr-2" />
                    ) : (
                      <ChevronLeft className="w-4 h-4 mr-2" />
                    )}
                    {t("previous")}
                  </Button>
                )}

                {currentStep < totalSteps ? (
                  <Button type="button" onClick={handleNext} className="flex-1">
                    {t("next")}
                    {language === "ar" ? (
                      <ChevronLeft className="w-4 h-4 ml-2" />
                    ) : (
                      <ChevronRight className="w-4 h-4 ml-2" />
                    )}
                  </Button>
                ) : (
                  <Button type="submit" className="flex-1" disabled={isGenerating}>
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        {t("generating")}
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 mr-2" />
                        {t("done")}
                      </>
                    )}
                  </Button>
                )}
              </div>
            </form>
          ) : (
            <AnimatePresence mode="wait">
              {!showThankYou ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-20"
                >
                  <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
                  <p className="text-lg text-muted-foreground">{t("preparingFiles")}</p>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center justify-center py-16 px-4"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="w-16 h-16 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center"
                  >
                    <Check className="w-8 h-8 text-white" />
                  </motion.div>

                  <h3 className="text-3xl font-bold text-gray-900 mb-2">✅ {t("thankYou")}</h3>
                  <p className="text-gray-600 text-center mb-8 max-w-sm">{t("thankYouMessage")}</p>

                  <div className="flex gap-6 mb-8">
                    <motion.a
                      href="https://m.me/hichem.chakh.chekh?hash=AbaJWAz_dvb8r1yv&source=qr_link_share"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
                    >
                      <MessageCircle className="w-7 h-7 text-white" />
                    </motion.a>

                    <motion.a
                      href="https://www.instagram.com/ploqpolq?igsh=emgzOGYxOWxvaHNr"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-14 h-14 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
                    >
                      <Instagram className="w-7 h-7 text-white" />
                    </motion.a>
                  </div>

                  <Button
                    onClick={handleThankYouClose}
                    className="w-full max-w-xs bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors"
                  >
                    {t("ok")}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </DialogContent>
      </Dialog>

      {/* Upgrade Popup Dialog */}
      <Dialog open={!!upgradePopup?.show} onOpenChange={(open) => !open && setUpgradePopup(null)}>
        <DialogContent className="sm:max-w-md border-2 border-accent">
          <DialogHeader className="flex flex-col items-center text-center space-y-4">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-accent" />
            </div>
            <DialogTitle className="text-xl font-bold text-primary">
              {upgradePopup?.targetPackage === t("professionalPackage")
                ? t("upgradeToProfessional")
                : t("upgradeToPremium")}
            </DialogTitle>
          </DialogHeader>
          <DialogFooter className="flex gap-4 w-full pt-2 sm:justify-center">
            <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setUpgradePopup(null)}>
              {t("no")}
            </Button>
            <Button className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90" onClick={confirmUpgrade}>
              {t("yes")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Date Error Popup Dialog */}
      <Dialog open={!!dateErrorPopup?.show} onOpenChange={(open) => !open && setDateErrorPopup(null)}>
        <DialogContent className="sm:max-w-md border-2 border-red-500">
          <DialogHeader className="flex flex-col items-center text-center space-y-4">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-500" />
            </div>
            <DialogTitle className="text-xl font-bold text-red-500">{t("dateErrorTitle")}</DialogTitle>
            <DialogDescription className="text-muted-foreground text-center">
              {dateErrorPopup?.message}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <Button
              className="w-full bg-red-500 hover:bg-red-600 text-white mt-2"
              onClick={() => setDateErrorPopup(null)}
            >
              {t("ok")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Image Error Popup */}
      <Dialog
        open={imageErrorPopup.show}
        onOpenChange={(open) => setImageErrorPopup((prev) => ({ ...prev, show: open }))}
      >
        <DialogContent className="sm:max-w-[425px] border-destructive/50">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-5 h-5" />
              {t("limitReached")}
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-center text-lg font-medium">{imageErrorPopup.message}</p>
          </div>
          <DialogFooter>
            <Button variant="destructive" onClick={() => setImageErrorPopup({ show: false, message: "" })}>
              {t("ok")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div
        ref={summaryRef}
        className="fixed -top-[9999px] left-0 w-[800px] p-8"
        style={{ backgroundColor: "#ffffff", color: "#111827", fontFamily: "system-ui, -apple-system, sans-serif" }}
      >
        <div className="text-center mb-8">
          <div
            className="w-16 h-16 rounded-xl mx-auto mb-4 flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #2563eb 0%, #9333ea 100%)" }}
          >
            <FileText className="w-8 h-8" style={{ color: "#ffffff" }} />
          </div>
          <h1
            className="text-2xl font-bold"
            style={{ color: "#111827", fontSize: "24px", fontWeight: "bold", marginBottom: "8px" }}
          >
            {t("projectDetails")}
          </h1>
          <p style={{ color: "#6b7280", fontSize: "16px" }}>Generated on {new Date().toLocaleDateString()}</p>
        </div>

        <div
          className="mb-6 p-4 rounded-lg"
          style={{ backgroundColor: "#dbeafe", padding: "16px", borderRadius: "8px", marginBottom: "24px" }}
        >
          <h2
            className="text-xl font-semibold"
            style={{ color: "#1e3a8a", fontSize: "20px", fontWeight: "600", marginBottom: "4px" }}
          >
            {localPackageName}
          </h2>
          <p style={{ color: "#1d4ed8", fontSize: "16px", fontWeight: "500" }}>{localPackagePrice}</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <strong style={{ color: "#111827" }}>{t("businessName")}:</strong>{" "}
              <span style={{ color: "#374151" }}>{formData.businessName}</span>
            </div>
            <div>
              <strong style={{ color: "#111827" }}>{t("industry")}:</strong>{" "}
              <span style={{ color: "#374151" }}>{formData.industry}</span>
            </div>
            <div>
              <strong style={{ color: "#111827" }}>{t("hasLogo")}:</strong>{" "}
              <span style={{ color: "#374151" }}>{formData.hasLogo}</span>
            </div>
            <div>
              <strong style={{ color: "#111827" }}>{t("designStyle")}:</strong>{" "}
              <span style={{ color: "#374151" }}>{formData.designStyle || "Not specified"}</span>
            </div>
            <div>
              <strong style={{ color: "#111827" }}>{t("targetAudience")}:</strong>{" "}
              <span style={{ color: "#374151" }}>{formData.targetAudience || "Not specified"}</span>
            </div>
            <div>
              <strong style={{ color: "#111827" }}>{t("country")}:</strong>{" "}
              <span style={{ color: "#374151" }}>{formData.country || "Not specified"}</span>
            </div>
          </div>

          <div>
            <strong style={{ color: "#111827" }}>{t("mainGoal")}:</strong>
            <p style={{ marginTop: "4px", color: "#4b5563", lineHeight: "1.5" }}>{formData.mainGoal}</p>
          </div>

          <div>
            <strong style={{ color: "#111827" }}>{t("preferredColors")}:</strong>{" "}
            <span style={{ color: "#374151" }}>{formData.preferredColors || "Not specified"}</span>
          </div>

          {formData.typeOfWork.length > 0 && (
            <div>
              <strong style={{ color: "#111827" }}>{t("typeOfWork")}:</strong>{" "}
              <span style={{ color: "#374151" }}>{formData.typeOfWork.join(", ")}</span>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
            <div>
              <strong style={{ color: "#111827" }}>{t("numberOfLogos")}:</strong>{" "}
              <span style={{ color: "#374151" }}>{formData.numLogos}</span>
            </div>
            <div>
              <strong style={{ color: "#111827" }}>{t("numberOfMockups")}:</strong>{" "}
              <span style={{ color: "#374151" }}>{formData.numMockups}</span>
            </div>
            <div>
              <strong style={{ color: "#111827" }}>{t("numberOfCards")}:</strong>{" "}
              <span style={{ color: "#374151" }}>{formData.numCards}</span>
            </div>
          </div>

          {formData.deliverableFormats.length > 0 && (
            <div>
              <strong style={{ color: "#111827" }}>{t("deliverableFormats")}:</strong>{" "}
              <span style={{ color: "#374151" }}>{formData.deliverableFormats.join(", ")}</span>
            </div>
          )}

          {formData.deadline && (
            <div>
              <strong style={{ color: "#111827" }}>{t("deadline")}:</strong>{" "}
              <span style={{ color: "#374151" }}>{formData.deadline}</span>
            </div>
          )}

          <div>
            <strong style={{ color: "#111827" }}>{t("projectDetailsText")}:</strong>
            <p style={{ marginTop: "4px", color: "#4b5563", lineHeight: "1.5", whiteSpace: "pre-wrap" }}>
              {formData.projectDetails}
            </p>
          </div>

          {formData.referenceImages.length > 0 && (
            <div>
              <strong style={{ color: "#111827", display: "block", marginBottom: "8px" }}>
                {t("uploadImages")} ({formData.referenceImages.length} file(s)):
              </strong>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginTop: "8px" }}>
                {imagePreviews.map((src, index) => (
                  <div key={index} style={{ textAlign: "center" }}>
                    <img
                      src={src || "/placeholder.svg"}
                      alt={`Reference ${index + 1}`}
                      style={{
                        width: "100%",
                        height: "120px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        border: "2px solid #e5e7eb",
                      }}
                    />
                    <p
                      style={{
                        fontSize: "10px",
                        color: "#6b7280",
                        marginTop: "4px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {formData.referenceImages[index]?.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
