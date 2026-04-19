"use client"

import { Button } from "@/components/ui/button"
import { useLocale } from "@/components/locale-provider"
import { Globe } from "lucide-react"

export function LocaleToggle() {
  const { locale, setLocale } = useLocale()

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-9 w-9"
      onClick={() => setLocale(locale === "es" ? "en" : "es")}
      title={locale === "es" ? "Switch to English" : "Cambiar a Español"}
    >
      <Globe className="h-4 w-4" />
      <span className="sr-only">
        {locale === "es" ? "Switch to English" : "Cambiar a Español"}
      </span>
    </Button>
  )
}
