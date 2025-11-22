"use client"

import { useTheme } from "./theme-context"
import { Moon, Sun } from "lucide-react"

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="flex items-center justify-center mb-6">
      <div className="relative">
        <div
          className="w-16 h-8 bg-gradient-to-r from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 rounded-full shadow-inner cursor-pointer transition-all duration-300 hover:shadow-lg"
          onClick={toggleTheme}
        >
          <div
            className={`absolute top-1 w-6 h-6 bg-white dark:bg-slate-900 rounded-full shadow-lg transition-all duration-300 ease-in-out transform flex items-center justify-center ${
              theme === "dark" ? "translate-x-8" : "translate-x-1"
            }`}
          >
            {theme === "light" ? (
              <Sun className="w-3 h-3 text-amber-500" />
            ) : (
              <Moon className="w-3 h-3 text-slate-400" />
            )}
          </div>
        </div>

        {/* Drag indicator */}
        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
          <div className="flex space-x-1">
            <div className="w-1 h-1 bg-slate-400 rounded-full animate-pulse"></div>
            <div className="w-1 h-1 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }}></div>
            <div className="w-1 h-1 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }}></div>
          </div>
        </div>
      </div>
    </div>
  )
}
