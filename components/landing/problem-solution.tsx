"use client"

import { Terminal, MousePointer } from "lucide-react"
import { useLocale } from "@/components/locale-provider"

export function ProblemSolution() {
  const { t } = useLocale()

  return (
    <section className="py-24 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            {t.problem.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.problem.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Before - CLI */}
          <div className="relative rounded-xl overflow-hidden border border-border bg-card">
            <div className="px-4 py-3 bg-destructive/10 border-b border-border flex items-center gap-2">
              <Terminal className="h-4 w-4 text-destructive" />
              <span className="text-sm font-medium text-destructive">{t.problem.before}</span>
            </div>
            <div className="p-6 font-mono text-sm">
              <div className="space-y-2 text-muted-foreground">
                <p><span className="text-foreground">PS C:\&gt;</span> winget upgrade</p>
                <p className="text-xs opacity-70"># ...</p>
                <p><span className="text-foreground">PS C:\&gt;</span> winget upgrade --id Microsoft.VisualStudioCode</p>
                <p className="text-xs opacity-70"># ...</p>
                <p><span className="text-foreground">PS C:\&gt;</span> winget upgrade --id Mozilla.Firefox</p>
                <p className="text-xs opacity-70"># ...</p>
                <p><span className="text-foreground">PS C:\&gt;</span> winget upgrade --id OpenJS.NodeJS</p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/50">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">✗</span>
                    {t.problem.cons?.technical || "Requiere conocimiento técnico"}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">✗</span>
                    {t.problem.cons?.commands || "Comandos difíciles de recordar"}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">✗</span>
                    {t.problem.cons?.visibility || "Sin visibilidad clara del estado"}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* After - GUI */}
          <div className="relative rounded-xl overflow-hidden border border-primary/50 bg-card shadow-lg shadow-primary/5">
            <div className="px-4 py-3 bg-primary/10 border-b border-primary/30 flex items-center gap-2">
              <MousePointer className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">{t.problem.after}</span>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {/* Step 1 */}
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">1</div>
                  <div className="flex-1">
                    <div className="text-foreground font-medium">{t.problem.steps.scan}</div>
                  </div>
                  <div className="px-3 py-1 rounded bg-secondary text-xs text-muted-foreground">2 seg</div>
                </div>

                {/* Step 2 */}
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">2</div>
                  <div className="flex-1">
                    <div className="text-foreground font-medium">{t.problem.steps.select}</div>
                  </div>
                  <div className="px-3 py-1 rounded bg-secondary text-xs text-muted-foreground">1 clic</div>
                </div>

                {/* Step 3 */}
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold text-sm">✓</div>
                  <div className="flex-1">
                    <div className="text-foreground font-medium">{t.problem.steps.done}</div>
                  </div>
                  <div className="px-3 py-1 rounded bg-accent/20 text-xs text-accent">Auto</div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border/50">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-accent">✓</span>
                    {t.problem.pros?.visual || "Interfaz visual e intuitiva"}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">✓</span>
                    {t.problem.pros?.noCommands || "Sin comandos que memorizar"}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">✓</span>
                    {t.problem.pros?.realtime || "Progreso claro en tiempo real"}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
