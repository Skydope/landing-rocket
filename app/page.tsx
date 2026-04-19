import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { ProblemSolution } from "@/components/landing/problem-solution"
import { Features } from "@/components/landing/features"
import { Screenshots } from "@/components/landing/screenshots"
import { Comparison } from "@/components/landing/comparison"
import { Security } from "@/components/landing/security"
import { CTA } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ProblemSolution />
        <section id="features">
          <Features />
        </section>
        <section id="screenshots">
          <Screenshots />
        </section>
        <section id="comparison">
          <Comparison />
        </section>
        <section id="security">
          <Security />
        </section>
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
