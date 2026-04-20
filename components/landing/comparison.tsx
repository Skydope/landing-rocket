"use client"

import { useLocale } from "@/components/locale-provider"
import { Check, X, Minus, Scale } from "lucide-react"

const featureKeys = ['gui', 'opensource', 'updates', 'themes', 'portable', 'security', 'noTelemetry', 'lightweight'] as const

// true = yes, false = no, null = partial
const comparisonData: Record<string, Record<typeof featureKeys[number], boolean | null>> = {
  rocket: {
    gui: true,
    opensource: true,
    updates: true,
    themes: true,
    portable: true,
    security: true,
    noTelemetry: true,
    lightweight: true,
  },
  wingetui: {
    gui: true,
    opensource: true,
    updates: true,
    themes: true,
    portable: false,
    security: null,
    noTelemetry: null,
    lightweight: false,
  },
  cli: {
    gui: false,
    opensource: true,
    updates: true,
    themes: false,
    portable: true,
    security: true,
    noTelemetry: true,
    lightweight: true,
  },
  winstall: {
    gui: true,
    opensource: true,
    updates: false,
    themes: false,
    portable: null,
    security: null,
    noTelemetry: null,
    lightweight: true,
  },
}

const toolKeys = ['rocket', 'wingetui', 'cli', 'winstall'] as const

function FeatureIcon({ value }: { value: boolean | null }) {
  if (value === true) {
    return (
      <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
        <Check className="w-4 h-4 text-accent" />
      </div>
    )
  }
  if (value === false) {
    return (
      <div className="w-6 h-6 rounded-full bg-destructive/20 flex items-center justify-center">
        <X className="w-4 h-4 text-destructive" />
      </div>
    )
  }
  return (
    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
      <Minus className="w-4 h-4 text-muted-foreground" />
    </div>
  )
}

export function Comparison() {
  const { t } = useLocale()

  return (
    <section className="py-24 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Scale className="h-4 w-4" />
            {t.comparison.badge}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            {t.comparison.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.comparison.subtitle}
          </p>
        </div>

        <div className="max-w-4xl mx-auto overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-4 font-medium text-muted-foreground"></th>
                {toolKeys.map((tool) => (
                  <th
                    key={tool}
                    className={`text-center py-4 px-4 font-semibold ${
                      tool === 'rocket' ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1">
                      {tool === 'rocket' && (
                        <img src="/icon.png" alt="Rocket Updater" className="w-12 h-12 mb-1" />
                      )}
                      {t.comparison.tools[tool]}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {featureKeys.map((feature) => (
                <tr key={feature} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                  <td className="py-4 px-4 text-sm text-muted-foreground">
                    {t.comparison.features[feature]}
                  </td>
                  {toolKeys.map((tool) => (
                    <td key={`${feature}-${tool}`} className="py-4 px-4">
                      <div className="flex justify-center">
                        <FeatureIcon value={comparisonData[tool][feature]} />
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mt-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-accent/20 flex items-center justify-center">
              <Check className="w-3 h-3 text-accent" />
            </div>
            <span>Sí</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-destructive/20 flex items-center justify-center">
              <X className="w-3 h-3 text-destructive" />
            </div>
            <span>No</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-muted flex items-center justify-center">
              <Minus className="w-3 h-3 text-muted-foreground" />
            </div>
            <span>Parcial</span>
          </div>
        </div>
      </div>
    </section>
  )
}
