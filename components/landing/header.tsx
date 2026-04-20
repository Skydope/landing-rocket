"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { LocaleToggle } from "@/components/locale-toggle"
import { useLocale } from "@/components/locale-provider"
import { Github, Download, Menu, X } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { t } = useLocale()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center px-4 md:px-6">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <img 
            src="/icon.png" 
            alt="Rocket Updater logo" 
            className="w-12 h-12 mb-2"
          />
          <span className="font-bold text-foreground">Rocket Updater</span>
        </a>

        {/* Desktop Nav - centered */}
        <nav className="hidden md:flex items-center justify-center gap-6 text-sm flex-1">
          <a href="/#features" className="text-muted-foreground hover:text-foreground transition-colors">
            {t.nav.features}
          </a>
          <a href="/#security" className="text-muted-foreground hover:text-foreground transition-colors">
            {t.nav.security}
          </a>
          <a href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
            {t.nav.about}
          </a>
          <a href="/changelog" className="text-muted-foreground hover:text-foreground transition-colors">
            {t.nav.changelog}
          </a>
          <a href="https://github.com/Skydope/rocket-updater" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
            {t.nav.docs}
          </a>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-2">
          <LocaleToggle />
          <ThemeToggle />
          <Button variant="ghost" size="sm" className="gap-2" asChild>
            <a href="https://github.com/Skydope/rocket-updater" target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </Button>
          <Button size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            {t.nav.download}
          </Button>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden p-2 text-muted-foreground hover:text-foreground ml-auto"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container px-4 py-4 flex flex-col gap-4">
            <a 
              href="/#features" 
              className="text-muted-foreground hover:text-foreground transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.features}
            </a>
            <a 
              href="/#security" 
              className="text-muted-foreground hover:text-foreground transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.security}
            </a>
            <a 
              href="/about" 
              className="text-muted-foreground hover:text-foreground transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.about}
            </a>
            <a 
              href="/changelog" 
              className="text-muted-foreground hover:text-foreground transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.changelog}
            </a>
            <a 
              href="https://github.com/Skydope/rocket-updater" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              {t.nav.docs}
            </a>
            <div className="flex items-center gap-2 pt-4 border-t border-border">
              <LocaleToggle />
              <ThemeToggle />
            </div>
            <div className="flex flex-col gap-2">
              <Button variant="outline" className="gap-2 justify-center" asChild>
                <a href="https://github.com/Skydope/rocket-updater" target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </Button>
              <Button className="gap-2 justify-center">
                <Download className="h-4 w-4" />
                {t.nav.download}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
