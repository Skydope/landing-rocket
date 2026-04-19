"use client"

import { Button } from "@/components/ui/button"
import { Download, Github, ChevronRight } from "lucide-react"
import { useLocale } from "@/components/locale-provider"

export function Hero() {
  const { t } = useLocale()

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '64px 64px'
        }}
      />

      <div className="container relative z-10 px-4 md:px-6">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mt-4">
          {/* Badge */}
          <a 
            href="https://github.com/Skydope/rocket-updater" 
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary hover:bg-primary/15 transition-colors"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            {t.hero.badge}
            <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </a>

          {/* Main headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance mb-6 text-foreground">
            {t.hero.title}
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 text-pretty">
            {t.hero.subtitle}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="lg" className="gap-2 px-8 h-12 text-base">
              <Download className="h-5 w-5" />
              {t.hero.cta}
            </Button>
            <Button size="lg" variant="outline" className="gap-2 px-8 h-12 text-base" asChild>
              <a href="https://github.com/Skydope/rocket-updater" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
                {t.hero.ctaSecondary}
              </a>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 md:gap-16 pt-8 border-t border-border/50">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-foreground">50+</div>
              <div className="text-sm text-muted-foreground">{t.hero.stats.downloads}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-foreground">100+</div>
              <div className="text-sm text-muted-foreground">{t.hero.stats.apps}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-accent flex items-center justify-center gap-1">
                <span>30</span>
                <span className="text-lg">seg</span>
              </div>
              <div className="text-sm text-muted-foreground">{t.hero.stats.time}</div>
            </div>
          </div>
        </div>

        {/* App Screenshot Preview */}
        <div className="mt-16 max-w-5xl mx-auto">
          <div className="relative rounded-xl overflow-hidden border border-border/50 bg-card/50 backdrop-blur-sm shadow-2xl shadow-primary/5">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border/50">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-accent/70" />
              </div>
              <div className="flex-1 text-center text-sm text-muted-foreground">Rocket Updater</div>
            </div>
            {/* App content preview */}
            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">3 actualizaciones disponibles</div>
                    <div className="text-sm text-muted-foreground">Último escaneo: hace 2 minutos</div>
                  </div>
                </div>
                <div className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">
                  Actualizar todo
                </div>
              </div>
              
              {/* App list preview */}
              <div className="space-y-3">
                {[
                  { name: "Visual Studio Code", current: "1.88.0", new: "1.89.1", icon: "🔷" },
                  { name: "Firefox", current: "124.0", new: "125.0.1", icon: "🦊" },
                  { name: "Node.js", current: "20.11.0", new: "20.12.2", icon: "💚" },
                ].map((app, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/30">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{app.icon}</span>
                      <div>
                        <div className="font-medium text-foreground">{app.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {app.current} → <span className="text-accent">{app.new}</span>
                        </div>
                      </div>
                    </div>
                    <div className="w-5 h-5 rounded border-2 border-primary bg-primary/20" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
