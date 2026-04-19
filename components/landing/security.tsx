"use client"

import { Shield, Eye, Lock, FileCode } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLocale } from "@/components/locale-provider"

const securityIcons = [Eye, Lock, FileCode]
const securityKeys = ['code', 'audit', 'privacy'] as const

export function Security() {
  const { t } = useLocale()

  return (
    <section id="security" className="py-24 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
              <Shield className="h-4 w-4" />
              {t.security.badge}
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              {t.security.title}
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8">
              {t.security.subtitle}
            </p>

            <div className="space-y-6">
              {securityKeys.map((key, index) => {
                const Icon = securityIcons[index]
                const feature = t.security.items[key]
                return (
                  <div key={key} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-8">
              <Button variant="outline" className="gap-2" asChild>
                <a href="https://github.com/Skydope/rocket-updater/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer">
                  <FileCode className="h-4 w-4" />
                  {t.security.viewPolicy}
                </a>
              </Button>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="rounded-xl border border-border bg-card p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{t.security.checklist}</h3>
                <p className="text-sm text-muted-foreground">{t.security.checklistSubtitle}</p>
              </div>

              <div className="space-y-3">
                {[
                  "Context Isolation enabled",
                  "Sandbox enabled",
                  "No Node integration in renderer",
                  "Preload scripts con contextBridge",
                  "CSP headers estrictos",
                  "Input sanitization",
                  "Electron Fuses (runAsNode=false)",
                  "Audit logging de acciones sensibles",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                    <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center">
                      <svg className="w-3 h-3 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -z-10 top-4 -right-4 w-full h-full rounded-xl bg-primary/5 border border-primary/10" />
          </div>
        </div>
      </div>
    </section>
  )
}
