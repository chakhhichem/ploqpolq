"use client"

import { useLanguage } from "./language-context"

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  const buttons = [
    { code: "en" as const, label: "E" },
    { code: "fr" as const, label: "F" },
    { code: "ar" as const, label: "AR" },
  ]

  return (
    <div className="flex items-center justify-center gap-3 mb-6">
      {buttons.map((btn) => (
        <button
          key={btn.code}
          onClick={() => setLanguage(btn.code)}
          className={`
            w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold
            transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110
            ${
              language === btn.code
                ? "bg-gradient-to-br from-amber-400 to-amber-500 text-slate-900 animate-pulse border-2 border-amber-300"
                : "bg-gradient-to-br from-slate-200 to-slate-300 text-slate-700 hover:from-amber-100 hover:to-amber-200 hover:text-slate-800 border-2 border-slate-300"
            }
          `}
        >
          {btn.label}
        </button>
      ))}
    </div>
  )
}
