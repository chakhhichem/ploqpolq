import PricingInfographic from "@/components/pricing-infographic"
import { LanguageProvider } from "@/components/language-context"
import { ThemeProvider } from "@/components/theme-context"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <ThemeProvider>
        <LanguageProvider>
          <PricingInfographic />
        </LanguageProvider>
      </ThemeProvider>
    </main>
  )
}
