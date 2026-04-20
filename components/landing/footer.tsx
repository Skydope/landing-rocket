"use client"

import { Github, Twitter, MessageCircle } from "lucide-react"
import { useLocale } from "@/components/locale-provider"

export function Footer() {
  const { t } = useLocale()

  return (
    <footer className="py-12 border-t border-border">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center gap-6">
          {/* Logo & description */}
          <div className="flex items-center gap-3">
            <img 
              src="/icon.png" 
              alt="Rocket Updater logo" 
              className="w-16 h-16 mb-4"
            />
            <div>
              <div className="font-semibold text-foreground">Rocket Updater</div>
              <div className="text-sm text-muted-foreground">{t.footer.tagline}</div>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="https://github.com/Skydope/rocket-updater" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              {t.footer.documentation}
            </a>
            <a href="https://github.com/Skydope/rocket-updater/releases" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              {t.footer.releases}
            </a>
            <a href="https://github.com/Skydope/rocket-updater/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              {t.footer.securityPolicy}
            </a>
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
            <a 
              href="https://github.com/Skydope/rocket-updater" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a 
              href="#" 
              className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a 
              href="#" 
              className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>
            {t.footer.copyright}{" "}
            <a href="https://github.com/Skydope" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              Augusto Natiello
            </a>
            {" "}•{" "}
            © {new Date().getFullYear()} Rocket Updater
          </p>
        </div>
      </div>
    </footer>
  )
}
