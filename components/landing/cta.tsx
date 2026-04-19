"use client"

import { Button } from "@/components/ui/button"
import { Download, Github, MessageCircle } from "lucide-react"
import { useLocale } from "@/components/locale-provider"

export function CTA() {
  const { t } = useLocale()

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-secondary/50 to-background">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            {t.cta.title}
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            {t.cta.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="gap-2 px-8 h-12 text-base">
              <Download className="h-5 w-5" />
              {t.cta.installer} (.exe)
            </Button>
            <Button size="lg" variant="outline" className="gap-2 px-8 h-12 text-base">
              <Download className="h-5 w-5" />
              {t.cta.portable} (.zip)
            </Button>
          </div>

          <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <a 
              href="https://github.com/Skydope/rocket-updater" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <span className="w-1 h-1 rounded-full bg-border" />
            <a 
              href="#" 
              className="flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Discord
            </a>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span>Windows 10/11 • x64</span>
          </div>
        </div>
      </div>
    </section>
  )
}
