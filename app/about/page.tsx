import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { AboutContent } from "@/components/about-content"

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

async function getGitHubUser(username: string): Promise<GitHubUser | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${username}`, {
      next: { revalidate: 3600 }
    })
    if (!res.ok) return null
    return res.json()
  } catch {
    return null
  }
}

export default async function AboutPage() {
  const user = await getGitHubUser("Skydope")

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <AboutContent user={user} />
      </main>
      <Footer />
    </div>
  )
}
