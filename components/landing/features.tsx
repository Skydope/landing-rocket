"use client"

import { 
  Scan, 
  Download, 
  Moon, 
  Bell, 
  Shield, 
  Code2, 
  Search, 
  Clock
} from "lucide-react"
import { useLocale } from "@/components/locale-provider"

const featureIcons = [Scan, Download, Moon, Bell, Shield, Code2, Search, Clock]
const featureKeys = ['scan', 'bulk', 'themes', 'notifications', 'security', 'opensource', 'search', 'scheduled'] as const

export function Features() {
  const { t } = useLocale()

  return (
    <section id="features" className="py-24 md:py-32 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            {t.features.badge}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            {t.features.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.features.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {featureKeys.map((key, index) => {
            const Icon = featureIcons[index]
            const feature = t.features.items[key]
            return (
              <div 
                key={key}
                className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
