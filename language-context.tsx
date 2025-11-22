"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Language = "en" | "fr" | "ar"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Header
    title: "ploqpolq Hichem",
    subtitle: "Branding & Packaging Design",
    intro:
      "Hi, I'm Hichem, a graphic designer passionate about packaging and branding. I create creative, modern, and eye-catching LOGO design & visual identity that bring products to life and connect with people. I'm always open to collaborations, freelance projects, and design opportunities.",

    // Main Packages
    mainPackages: "Main Packages",
    recommended: "Recommended",

    // Starter Package
    starterPackage: "Starter Package",
    starterFeature1: "Professional logo design (3 proposals + 2 free revisions)",
    starterFeature2: "Color palette + typography selection",
    starterFeature3: "Simple business card or letterhead",
    starterFeature4: "Print-ready + transparent PNG files",

    // Professional Package
    professionalPackage: "Professional Package",
    professionalFeature1: "Everything in Starter",
    professionalFeature2: "Full visual identity (logo + colors + fonts + business cards + email signature)",
    professionalFeature3: "One packaging/label design ready to print + 3D mockup",
    professionalFeature4: "Simple brand usage guide",
    professionalFeature5: "3 free revisions per main design",

    // Premium Package
    premiumPackage: "Premium Package",
    fullBranding: "Full Branding",
    premiumFeature1: "Everything in Professional",
    premiumFeature2: "Up to 3 packaging/label designs with 3D mockups",
    premiumFeature3: "Full brand book",
    premiumFeature4: "Social media templates (post, story, cover)",
    premiumFeature5: "Custom icons and brand elements",
    premiumFeature6: "Organized files in Drive or Zip",

    // Add-ons
    addOns: "Add-ons",
    additionalPackage: "Additional Package/Label",
    extraMockups: "Extra Mockups",
    extraMockupsPrice: "1,500–2,500 DZD each",
    expandedBrandBook: "Expanded Brand Book",
    socialMediaPack: "Social Media Pack (5 posts + 5 stories)",
    stockPhotos: "High-quality Stock Photos",
    onRequest: "on request",

    // Footer
    importantNotes: "Important Notes",
    upfrontPayment: "30% upfront payment required",
    finalFiles: "Final files delivered upon full payment",
    freeRevisions: "3 free revisions on each main design",
    extraFees: "Major changes beyond revisions incur extra fees",

    // Modal Form
    projectDetails: "Project Details",
    choose: "Choose",
    businessInformation: "Business Information",
    designRequirements: "Design Requirements",
    workSpecifications: "Work Specifications",
    additionalInformation: "Additional Information",
    next: "Next",
    previous: "Previous",
    step: "Step",
    of: "of",
    businessName: "Business / Brand Name",
    businessNameRequired: "Business name is required",
    industry: "Industry / Field",
    industryRequired: "Industry is required",
    hasLogo: "Do you already have a logo?",
    hasLogoRequired: "Please select if you have a logo",
    yes: "Yes",
    no: "No",
    mainGoal: "Main Goal of the Design",
    mainGoalRequired: "Main goal is required",
    preferredColors: "Preferred colors or palette",
    uploadImages: "Upload inspiration/reference images",
    designStyle: "Design style",
    minimalist: "Minimalist",
    luxury: "Luxury",
    modern: "Modern",
    traditional: "Traditional",
    other: "Other",
    typeOfWork: "Type of Work",
    logoOnly: "Logo only",
    addMockups: "Add Mockups",
    addBusinessCard: "Add Business Card",
    addSocialMedia: "Add Social Media Templates",
    numberOfLogos: "Number of Logos",
    numberOfMockups: "Number of Mockups",
    numberOfCards: "Number of Cards/Templates",
    targetAudience: "Target Audience",
    country: "Country/Region",
    deliverableFormats: "Deliverable formats needed",
    png: "PNG",
    pdf: "PDF",
    ai: "AI",
    eps: "EPS",
    deadline: "Deadline / Delivery Date",
    projectDetailsText: "Project Details & Additional Info",
    projectDetailsRequired: "Project details are required",
    done: "Done",
    generating: "Generating files...",
    preparingFiles: "Preparing your files...",
    thankYou: "Thank You!",
    thankYouMessage: "Thank you for the details. Now share and send this file to the designer.",
    close: "Close",
    errorGenerating: "Error generating files. Please try again.",
    fillRequired: "Please fill in all required fields",
    ok: "OK",
    upgradeToProfessional: "This feature is available only in the Professional Package. Do you want to upgrade?",
    upgradeToPremium: "This feature is available only in the Premium Package. Do you want to upgrade?",
    dateErrorTitle: "Impossible",
    dateErrorText: "Impossible, brother. This is not possible. Sorry, this work needs at least two days.",
    premiumDateErrorText: "For Premium Package, please choose a delivery date of at least 3 days.",
    maxImagesReached: "You can only upload a maximum of 4 images.",
    limitReached: "Limit Reached",
  },
  fr: {
    // Header
    title: "ploqpolq Hichem",
    subtitle: "Design de Marque et Emballage",
    intro:
      "Salut, je suis Hichem, un graphiste passionné par l'emballage et l'image de marque. Je crée des designs de LOGO créatifs, modernes et accrocheurs ainsi que des identités visuelles qui donnent vie aux produits et connectent avec les gens. Je suis toujours ouvert aux collaborations, projets freelance et opportunités de design.",

    // Main Packages
    mainPackages: "Forfaits Principaux",
    recommended: "Recommandé",

    // Starter Package
    starterPackage: "Forfait Débutant",
    starterFeature1: "Design de logo professionnel (3 propositions + 2 révisions gratuites)",
    starterFeature2: "Palette de couleurs + sélection typographique",
    starterFeature3: "Carte de visite simple ou en-tête",
    starterFeature4: "Fichiers prêts à imprimer + PNG transparents",

    // Professional Package
    professionalPackage: "Forfait Professionnel",
    professionalFeature1: "Tout ce qui est dans Débutant",
    professionalFeature2: "Identité visuelle complète (logo + couleurs + polices + cartes de visite + signature email)",
    professionalFeature3: "Un design d'emballage/étiquette prêt à imprimer + maquette 3D",
    professionalFeature4: "Guide d'utilisation de marque simple",
    professionalFeature5: "3 révisions gratuites par design principal",

    // Premium Package
    premiumPackage: "Forfait Premium",
    fullBranding: "Image de Marque Complète",
    premiumFeature1: "Tout ce qui est dans Professionnel",
    premiumFeature2: "Jusqu'à 3 designs d'emballage/étiquette avec maquettes 3D",
    premiumFeature3: "Livre de marque complet",
    premiumFeature4: "Modèles de médias sociaux (post, story, couverture)",
    premiumFeature5: "Icônes personnalisées et éléments de marque",
    premiumFeature6: "Fichiers organisés dans Drive ou Zip",

    // Add-ons
    addOns: "Extensions",
    additionalPackage: "Emballage/Étiquette Supplémentaire",
    extraMockups: "Maquettes Supplémentaires",
    extraMockupsPrice: "1,500–2,500 DZD chacune",
    expandedBrandBook: "Livre de Marque Étendu",
    socialMediaPack: "Pack Médias Sociaux (5 posts + 5 stories)",
    stockPhotos: "Photos Stock de Haute Qualité",
    onRequest: "sur demande",

    // Footer
    importantNotes: "Notes Importantes",
    upfrontPayment: "30% de paiement initial requis",
    finalFiles: "Fichiers finaux livrés après paiement complet",
    freeRevisions: "3 révisions gratuites sur chaque design principal",
    extraFees: "Les changements majeurs au-delà des révisions entraînent des frais supplémentaires",

    // Modal Form
    projectDetails: "Détails du Projet",
    choose: "Choisir",
    businessInformation: "Informations sur l'Entreprise",
    designRequirements: "Exigences de Design",
    workSpecifications: "Spécifications du Travail",
    additionalInformation: "Informations Supplémentaires",
    next: "Suivant",
    previous: "Précédent",
    step: "Étape",
    of: "de",
    businessName: "Nom de l'Entreprise / Marque",
    businessNameRequired: "Le nom de l'entreprise est requis",
    industry: "Industrie / Domaine",
    industryRequired: "L'industrie est requise",
    hasLogo: "Avez-vous déjà un logo ?",
    hasLogoRequired: "Veuillez sélectionner si vous avez un logo",
    yes: "Oui",
    no: "Non",
    mainGoal: "Objectif Principal du Design",
    mainGoalRequired: "L'objectif principal est requis",
    preferredColors: "Couleurs ou palette préférées",
    uploadImages: "Télécharger des images d'inspiration/référence",
    designStyle: "Style de design",
    minimalist: "Minimaliste",
    luxury: "Luxe",
    modern: "Moderne",
    traditional: "Traditionnel",
    other: "Autre",
    typeOfWork: "Type de Travail",
    logoOnly: "Logo seulement",
    addMockups: "Ajouter des Maquettes",
    addBusinessCard: "Ajouter une Carte de Visite",
    addSocialMedia: "Ajouter des Modèles de Médias Sociaux",
    numberOfLogos: "Nombre de Logos",
    numberOfMockups: "Nombre de Maquettes",
    numberOfCards: "Nombre de Cartes/Modèles",
    targetAudience: "Public Cible",
    country: "Pays/Région",
    deliverableFormats: "Formats de livrables nécessaires",
    png: "PNG",
    pdf: "PDF",
    ai: "AI",
    eps: "EPS",
    deadline: "Date Limite / Livraison",
    projectDetailsText: "Détails du Projet et Informations Supplémentaires",
    projectDetailsRequired: "Les détails du projet sont requis",
    done: "Terminé",
    generating: "Génération des fichiers...",
    preparingFiles: "Préparation de vos fichiers...",
    thankYou: "Merci !",
    thankYouMessage: "Merci pour les détails. Maintenant partagez et envoyez ce fichier au designer.",
    close: "Fermer",
    errorGenerating: "Erreur lors de la génération des fichiers. Veuillez réessayer.",
    fillRequired: "Veuillez remplir tous les champs requis",
    ok: "OK",
    upgradeToProfessional:
      "Cette fonctionnalité est disponible uniquement dans le Forfait Professionnel. Voulez-vous mettre à niveau ?",
    upgradeToPremium:
      "Cette fonctionnalité est disponible uniquement dans le Forfait Premium. Voulez-vous mettre à niveau ?",
    dateErrorTitle: "Impossible",
    dateErrorText: "Impossible, mon frère. Ce n'est pas possible. Désolé, ce travail nécessite au moins deux jours.",
    premiumDateErrorText: "Pour le Forfait Premium, veuillez choisir une date de livraison d'au moins 3 jours.",
    maxImagesReached: "Vous ne pouvez télécharger qu'un maximum de 4 images.",
    limitReached: "Limite Atteinte",
  },
  ar: {
    // Header
    title: "ploqpolq هشام",
    subtitle: "تصميم العلامة التجارية والتغليف",
    intro:
      "مرحباً، أنا هشام، مصمم جرافيك شغوف بالتغليف والعلامات التجارية. أقوم بإنشاء تصاميم شعارات إبداعية وعصرية وجذابة وهوية بصرية تبث الحياة في المنتجات وتتواصل مع الناس. أنا دائماً منفتح للتعاون والمشاريع المستقلة وفرص التصميم.",

    // Main Packages
    mainPackages: "الباقات الرئيسية",
    recommended: "موصى به",

    // Starter Package
    starterPackage: "الباقة المبتدئة",
    starterFeature1: "تصميم شعار احترافي (3 مقترحات + مراجعتان مجانيتان)",
    starterFeature2: "لوحة ألوان + اختيار الخطوط",
    starterFeature3: "بطاقة عمل بسيطة أو ورقة رسمية",
    starterFeature4: "ملفات جاهزة للطباعة + PNG شفافة",

    // Professional Package
    professionalPackage: "الباقة المهنية",
    professionalFeature1: "كل ما في الباقة المبتدئة",
    professionalFeature2: "هوية بصرية كاملة (شعار + ألوان + خطوط + بطاقات عمل + توقيع إيميل)",
    professionalFeature3: "تصميم تغليف/ملصق واحد جاهز للطباعة + نموذج ثلاثي الأبعاد",
    professionalFeature4: "دليل استخدام العلامة التجارية البسيط",
    professionalFeature5: "3 مراجعات مجانية لكل تصميم رئيسي",

    // Premium Package
    premiumPackage: "الباقة المميزة",
    fullBranding: "العلامة التجارية الكاملة",
    premiumFeature1: "كل ما في الباقة المهنية",
    premiumFeature2: "حتى 3 تصاميم تغليف/ملصقات مع نماذج ثلاثية الأبعاد",
    premiumFeature3: "كتاب العلامة التجارية الكامل",
    premiumFeature4: "قوالب وسائل التواصل الاجتماعي (منشور، قصة، غلاف)",
    premiumFeature5: "أيقونات مخصصة وعناصر العلامة التجارية",
    premiumFeature6: "ملفات منظمة في Drive أو Zip",

    // Add-ons
    addOns: "الإضافات",
    additionalPackage: "تغليف/ملصق إضافي",
    extraMockups: "نماذج إضافية",
    extraMockupsPrice: "1,500–2,500 دج لكل واحد",
    expandedBrandBook: "كتاب العلامة التجارية الموسع",
    socialMediaPack: "حزمة وسائل التواصل الاجتماعي (5 منشورات + 5 قصص)",
    stockPhotos: "صور مخزنة عالية الجودة",
    onRequest: "عند الطلب",

    // Footer
    importantNotes: "ملاحظات مهمة",
    upfrontPayment: "مطلوب دفع 30% مقدماً",
    finalFiles: "تسليم الملفات النهائية عند الدفع الكامل",
    freeRevisions: "3 مراجعات مجانية على كل تصميم رئيسي",
    extraFees: "التغييرات الكبيرة خارج المراجعات تتطلب رسوم إضافية",

    // Modal Form
    projectDetails: "تفاصيل المشروع",
    choose: "اختر",
    businessInformation: "معلومات الشركة",
    designRequirements: "متطلبات التصميم",
    workSpecifications: "مواصفات العمل",
    additionalInformation: "معلومات إضافية",
    next: "التالي",
    previous: "السابق",
    step: "خطوة",
    of: "من",
    businessName: "اسم الشركة / العلامة التجارية",
    businessNameRequired: "اسم الشركة مطلوب",
    industry: "الصناعة / المجال",
    industryRequired: "الصناعة مطلوبة",
    hasLogo: "هل لديك شعار بالفعل؟",
    hasLogoRequired: "يرجى اختيار ما إذا كان لديك شعار",
    yes: "نعم",
    no: "لا",
    mainGoal: "الهدف الرئيسي من التصميم",
    mainGoalRequired: "الهدف الرئيسي مطلوب",
    preferredColors: "الألوان أو اللوحة المفضلة",
    uploadImages: "رفع صور الإلهام/المرجع",
    designStyle: "نمط التصميم",
    minimalist: "بسيط",
    luxury: "فاخر",
    modern: "عصري",
    traditional: "تقليدي",
    other: "آخر",
    typeOfWork: "نوع العمل",
    logoOnly: "شعار فقط",
    addMockups: "إضافة نماذج",
    addBusinessCard: "إضافة بطاقة عمل",
    addSocialMedia: "إضافة قوالب وسائل التواصل الاجتماعي",
    numberOfLogos: "عدد الشعارات",
    numberOfMockups: "عدد النماذج",
    numberOfCards: "عدد البطاقات/القوالب",
    targetAudience: "الجمهور المستهدف",
    country: "البلد/المنطقة",
    deliverableFormats: "تنسيقات التسليم المطلوبة",
    png: "PNG",
    pdf: "PDF",
    ai: "AI",
    eps: "EPS",
    deadline: "الموعد النهائي / تاريخ التسليم",
    projectDetailsText: "تفاصيل المشروع والمعلومات الإضافية",
    projectDetailsRequired: "تفاصيل المشروع مطلوبة",
    done: "تم",
    generating: "جاري إنشاء الملفات...",
    preparingFiles: "جاري تحضير ملفاتك...",
    thankYou: "شكراً لك!",
    thankYouMessage: "شكراً لك على التفاصيل. الآن شارك وأرسل هذا الملف للمصمم.",
    close: "إغلاق",
    errorGenerating: "خطأ في إنشاء الملفات. يرجى المحاولة مرة أخرى.",
    fillRequired: "يرجى ملء جميع الحقول المطلوبة",
    ok: "موافق",
    upgradeToProfessional: "هذه الميزة متوفرة فقط في الباقة المهنية. هل تريد الترقية؟",
    upgradeToPremium: "هذه الميزة متوفرة فقط في الباقة المميزة. هل تريد الترقية؟",
    dateErrorTitle: "مستحيل",
    dateErrorText: "مستحيل يا أخي. هذا غير ممكن. آسف، هذا العمل يحتاج إلى يومين على الأقل.",
    premiumDateErrorText: "بالنسبة للباقة المميزة، يرجى اختيار موعد تسليم لا يقل عن 3 أيام.",
    maxImagesReached: "يمكنك تحميل 4 صور كحد أقصى.",
    limitReached: "تم الوصول للحد الأقصى",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)["en"]] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <div className={language === "ar" ? "rtl" : "ltr"}>{children}</div>
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
