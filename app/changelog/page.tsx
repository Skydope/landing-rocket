"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { useLocale } from "@/components/locale-provider"
import { Button } from "@/components/ui/button"
import { Tag, Calendar, ExternalLink, Download, GitBranch } from "lucide-react"

interface Release {
  id: number
  tag_name: string
  name: string
  body: string
  published_at: string
  html_url: string
  prerelease: boolean
  assets: {
    name: string
    download_count: number
    browser_download_url: string
  }[]
}

export default function ChangelogPage() {
  const { t } = useLocale()
  const [releases, setReleases] = useState<Release[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchReleases() {
      try {
        const res = await fetch("https://api.github.com/repos/Skydope/rocket-updater/releases")
        if (!res.ok) throw new Error("Failed to fetch releases")
        const data = await res.json()
        setReleases(data)
      } catch {
        setError(t.changelog.error)
      } finally {
        setLoading(false)
      }
    }
    fetchReleases()
  }, [t.changelog.error])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const parseMarkdown = (text: string) => {
    // Simple markdown parsing for release notes
    return text
      .replace(/### (.*)/g, '<h3 class="text-lg font-semibold text-foreground mt-4 mb-2">$1</h3>')
      .replace(/## (.*)/g, '<h2 class="text-xl font-bold text-foreground mt-6 mb-3">$1</h2>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
      .replace(/`(.*?)`/g, '<code class="px-1.5 py-0.5 rounded bg-secondary text-sm font-mono">$1</code>')
      .replace(/- (.*)/g, '<li class="ml-4 text-muted-foreground">$1</li>')
      .replace(/\n\n/g, '</p><p class="mt-2">')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              {/* Header */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  <GitBranch className="h-4 w-4" />
                  {t.changelog.title}
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {t.changelog.title}
                </h1>
                <p className="text-lg text-muted-foreground">
                  {t.changelog.subtitle}
                </p>
              </div>

              {/* Loading state */}
              {loading && (
                <div className="flex items-center justify-center py-16">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    {t.changelog.loading}
                  </div>
                </div>
              )}

              {/* Error state */}
              {error && (
                <div className="text-center py-16">
                  <p className="text-muted-foreground">{error}</p>
                  <Button variant="outline" className="mt-4" asChild>
                    <a href="https://github.com/Skydope/rocket-updater/releases" target="_blank" rel="noopener noreferrer">
                      {t.changelog.viewOnGithub}
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              )}

              {/* Releases list */}
              {!loading && !error && releases.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-muted-foreground">No releases yet.</p>
                </div>
              )}

              {!loading && !error && releases.length > 0 && (
                <div className="space-y-8">
                  {releases.map((release, index) => (
                    <article 
                      key={release.id}
                      className={`relative rounded-xl border bg-card p-6 md:p-8 ${
                        index === 0 ? "border-primary/50 ring-1 ring-primary/20" : "border-border"
                      }`}
                    >
                      {/* Latest badge */}
                      {index === 0 && (
                        <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                          {t.changelog.latest}
                        </div>
                      )}

                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2 text-xl font-bold text-foreground">
                            <Tag className="h-5 w-5 text-primary" />
                            {release.tag_name}
                          </div>
                          {release.prerelease && (
                            <span className="px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-500 text-xs font-medium">
                              Pre-release
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {t.changelog.released}: {formatDate(release.published_at)}
                        </div>
                      </div>

                      {/* Release name if different from tag */}
                      {release.name && release.name !== release.tag_name && (
                        <h2 className="text-lg font-semibold text-foreground mb-4">{release.name}</h2>
                      )}

                      {/* Body */}
                      {release.body && (
                        <div 
                          className="prose prose-sm prose-invert max-w-none text-muted-foreground"
                          dangerouslySetInnerHTML={{ __html: parseMarkdown(release.body) }}
                        />
                      )}

                      {/* Assets */}
                      {release.assets && release.assets.length > 0 && (
                        <div className="mt-6 pt-4 border-t border-border">
                          <div className="flex flex-wrap gap-2">
                            {release.assets.slice(0, 3).map((asset) => (
                              <Button key={asset.name} variant="outline" size="sm" asChild>
                                <a href={asset.browser_download_url} className="gap-2">
                                  <Download className="h-4 w-4" />
                                  {asset.name}
                                </a>
                              </Button>
                            ))}
                            <Button variant="ghost" size="sm" asChild>
                              <a href={release.html_url} target="_blank" rel="noopener noreferrer" className="gap-2">
                                {t.changelog.viewOnGithub}
                                <ExternalLink className="h-4 w-4" />
                              </a>
                            </Button>
                          </div>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}

              {/* View all on GitHub */}
              <div className="mt-12 text-center">
                <Button variant="outline" asChild>
                  <a href="https://github.com/Skydope/rocket-updater/releases" target="_blank" rel="noopener noreferrer" className="gap-2">
                    {t.changelog.viewOnGithub}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
