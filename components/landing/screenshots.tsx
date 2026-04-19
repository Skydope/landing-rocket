"use client"

import { useState } from "react"
import { useLocale } from "@/components/locale-provider"
import { Monitor, RefreshCw, Settings } from "lucide-react"

const screenshots = [
  {
    id: "main",
    image: "/screenshots/main-view.jpg",
    icon: Monitor,
  },
  {
    id: "update",
    image: "/screenshots/update-progress.jpg",
    icon: RefreshCw,
  },
  {
    id: "settings",
    image: "/screenshots/settings.jpg",
    icon: Settings,
  },
]

const screenshotLabels = {
  es: {
    main: { title: "Vista principal", description: "Escanea y visualiza todas tus aplicaciones instaladas" },
    update: { title: "Actualizaciones", description: "Sigue el progreso de las actualizaciones en tiempo real" },
    settings: { title: "Configuración", description: "Personaliza la app a tu gusto" },
    badge: "Capturas",
    title: "Mira Rocket Updater en acción",
    subtitle: "Una interfaz intuitiva diseñada para hacer las actualizaciones simples",
  },
  en: {
    main: { title: "Main view", description: "Scan and visualize all your installed applications" },
    update: { title: "Updates", description: "Follow update progress in real time" },
    settings: { title: "Settings", description: "Customize the app to your liking" },
    badge: "Screenshots",
    title: "See Rocket Updater in action",
    subtitle: "An intuitive interface designed to make updates simple",
  },
}

export function Screenshots() {
  const [activeIndex, setActiveIndex] = useState(0)
  const { locale } = useLocale()
  const labels = screenshotLabels[locale]

  return (
    <section className="py-24 md:py-32 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Monitor className="h-4 w-4" />
            {labels.badge}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            {labels.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {labels.subtitle}
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Screenshot tabs */}
          <div className="flex justify-center gap-2 mb-8">
            {screenshots.map((screenshot, index) => {
              const Icon = screenshot.icon
              const label = labels[screenshot.id as keyof typeof labels] as { title: string; description: string }
              return (
                <button
                  key={screenshot.id}
                  onClick={() => setActiveIndex(index)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeIndex === index
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{label.title}</span>
                </button>
              )
            })}
          </div>

          {/* Screenshot display */}
          <div className="relative rounded-xl overflow-hidden border border-border bg-card shadow-2xl shadow-primary/5">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border/50">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-accent/70" />
              </div>
              <div className="flex-1 text-center text-sm text-muted-foreground">Rocket Updater</div>
            </div>
            
            {/* Screenshot */}
            <div className="relative aspect-[16/10] overflow-hidden">
              {screenshots.map((screenshot, index) => (
                <img
                  key={screenshot.id}
                  src={screenshot.image}
                  alt={`Rocket Updater ${screenshot.id}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                    activeIndex === index ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Caption */}
          <div className="text-center mt-6">
            {(() => {
              const currentLabel = labels[screenshots[activeIndex].id as keyof typeof labels] as { title: string; description: string }
              return (
                <>
                  <h3 className="font-semibold text-foreground">{currentLabel.title}</h3>
                  <p className="text-sm text-muted-foreground">{currentLabel.description}</p>
                </>
              )
            })()}
          </div>
        </div>
      </div>
    </section>
  )
}
