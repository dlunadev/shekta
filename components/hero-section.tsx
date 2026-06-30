"use client"

import { useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"
import gsap from "gsap"

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const eyebrowRef = useRef<HTMLParagraphElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const descRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const arrowRef = useRef<HTMLDivElement>(null)
  const badge1Ref = useRef<HTMLDivElement>(null)
  const badge2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

      tl.from(eyebrowRef.current, { y: 20, opacity: 0, duration: 0.6, delay: 0.3 })
        .from(headingRef.current, { y: 40, opacity: 0, duration: 0.9 }, "-=0.3")
        .from(subtitleRef.current, { y: 30, opacity: 0, duration: 0.7 }, "-=0.5")
        .from(descRef.current, { y: 24, opacity: 0, duration: 0.7 }, "-=0.4")
        .from(ctaRef.current, { y: 20, opacity: 0, duration: 0.6 }, "-=0.3")
        .from(arrowRef.current, { opacity: 0, duration: 0.5 }, "-=0.2")
        .from([badge1Ref.current, badge2Ref.current], {
          scale: 0.8,
          opacity: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "back.out(1.7)",
        }, "<-0.3")
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24"
    >
      {/* Ambient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/12 rounded-full blur-[100px] animate-orb" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[80px] animate-orb-delay" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      {/* Floating glass badges */}
      <div
        ref={badge1Ref}
        className="absolute top-32 right-8 md:right-24 hidden sm:flex items-center gap-2 glass-card rounded-2xl px-4 py-3 animate-float"
      >
        <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
        <span className="text-xs text-foreground/70 font-medium">Bioseguridad certificada</span>
      </div>
      <div
        ref={badge2Ref}
        className="absolute bottom-40 left-8 md:left-24 hidden sm:flex items-center gap-2 glass-card rounded-2xl px-4 py-3 animate-float"
        style={{ animationDelay: "3s" }}
      >
        <span className="text-sm">✦</span>
        <span className="text-xs text-foreground/70 font-medium">Joyería premium</span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <p
            ref={eyebrowRef}
            className="text-primary text-xs tracking-[0.3em] uppercase font-semibold"
          >
            Arte Corporal Profesional
          </p>

          <h1
            ref={headingRef}
            className="text-6xl md:text-8xl lg:text-[6.5rem] font-bold leading-[0.95] tracking-tight"
          >
            Expresa tu
            <span className="block bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent mt-2">
              Identidad
            </span>
          </h1>

          <p
            ref={subtitleRef}
            className="text-xl md:text-2xl text-foreground/60 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Modifica la personalidad de tu cuerpo mediante arte corporal
          </p>

          <div ref={descRef} className="max-w-2xl mx-auto">
            <div className="glass-card rounded-2xl px-6 py-5 text-sm text-foreground/50 leading-relaxed text-left">
              Un espacio donde la estética, la precisión y la higiene se combinan para crear resultados únicos.
              Trabajo de forma aséptica, con materiales estériles y joyería de alta calidad, garantizando
              una experiencia segura, profesional y personalizada.
            </div>
          </div>

          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-4">
            <Button
              size="lg"
              className="px-8 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 hover:scale-105"
              onClick={() => scrollToSection("portfolio")}
            >
              Ver Portfolio
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-8 rounded-full glass border-white/10 hover:bg-white/05 hover:border-white/15 transition-all duration-300"
              onClick={() => scrollToSection("contacto")}
            >
              Agendar Cita
            </Button>
          </div>

          <div ref={arrowRef} className="pt-8">
            <button
              onClick={() => scrollToSection("portfolio")}
              className="text-foreground/30 hover:text-primary transition-colors duration-300 animate-float"
              aria-label="Scroll"
            >
              <ArrowDown size={28} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
