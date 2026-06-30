import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { PortfolioGrid } from "@/components/portfolio-grid"
import { ServicesSection } from "@/components/services-section"
import { ProductsSection } from "@/components/products-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"

export default function Home() {
  return (
    <main className="min-h-screen">
      <AnimatedBackground />
      <Navigation />
      <HeroSection />
      <PortfolioGrid />
      <ServicesSection />
      <ProductsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
