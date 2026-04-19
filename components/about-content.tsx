"use client"

import { Github, MapPin, Link as LinkIcon, Calendar, BookOpen, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLocale } from "@/components/locale-provider"

interface GitHubUser {
  login: string
  name: string | null
  avatar_url: string
  html_url: string
  bio: string | null
  location: string | null
  blog: string | null
  public_repos: number
  followers: number
  following: number
  created_at: string
  twitter_username: string | null
}

interface AboutContentProps {
  user: GitHubUser | null
}

export function AboutContent({ user }: AboutContentProps) {
  const { t } = useLocale()

  return (
    <section className="py-24 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Profile card */}
          <div className="flex flex-col items-center text-center mb-16">
            {user ? (
              <>
                <div className="relative mb-6">
                  <img
                    src={user.avatar_url}
                    alt={user.name || user.login}
                    className="w-32 h-32 rounded-full border-4 border-primary/20"
                  />
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                    <Github className="w-5 h-5 text-accent-foreground" />
                  </div>
                </div>
                
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  {user.name || user.login}
                </h1>
                
                <p className="text-lg text-primary font-medium mb-4">@{user.login}</p>
                
                {user.bio && (
                  <p className="text-muted-foreground max-w-xl mb-6">{user.bio}</p>
                )}

                {/* Stats */}
                <div className="flex flex-wrap justify-center gap-6 mb-6">
                  {user.location && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {user.location}
                    </div>
                  )}
                  {user.blog && (
                    <a 
                      href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <LinkIcon className="w-4 h-4" />
                      {user.blog.replace(/^https?:\/\//, '')}
                    </a>
                  )}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {t.about.stats.memberSince} {new Date(user.created_at).getFullYear()}
                  </div>
                </div>

                {/* GitHub stats */}
                <div className="flex gap-6 mb-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground">{user.public_repos}</div>
                    <div className="text-sm text-muted-foreground">{t.about.stats.repos}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground">{user.followers}</div>
                    <div className="text-sm text-muted-foreground">{t.about.stats.followers}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground">{user.following}</div>
                    <div className="text-sm text-muted-foreground">{t.about.stats.following}</div>
                  </div>
                </div>

                <Button asChild>
                  <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="gap-2">
                    <Github className="w-4 h-4" />
                    {t.about.stats.repos === 'Repositories' ? 'View GitHub Profile' : 'Ver perfil en GitHub'}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </Button>
              </>
            ) : (
              <>
                <div className="w-32 h-32 rounded-full bg-secondary mb-6" />
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Skydope</h1>
                <p className="text-muted-foreground">Desarrollador de Rocket Updater</p>
              </>
            )}
          </div>

          {/* Introduction */}
          <div className="rounded-xl border border-border bg-card p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">{t.about.title}</h2>
            </div>

            <div className="prose prose-invert max-w-none">
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                {t.about.intro.title}
              </p>

              <p className="text-muted-foreground leading-relaxed mb-6">
                {t.about.intro.description}
              </p>

              <p className="text-muted-foreground leading-relaxed">
                {t.about.intro.motivation}
              </p>
            </div>

            {/* Contact / Links */}
            <div className="mt-8 pt-8 border-t border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">{t.about.connect}</h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" size="sm" asChild>
                  <a href="https://github.com/Skydope" target="_blank" rel="noopener noreferrer" className="gap-2">
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://www.linkedin.com/in/augusto-natiello/" target="_blank" rel="noopener noreferrer" className="gap-2">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                    LinkedIn
                  </a>
                </Button>
                {user?.twitter_username && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={`https://twitter.com/${user.twitter_username}`} target="_blank" rel="noopener noreferrer" className="gap-2">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                      Twitter
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
