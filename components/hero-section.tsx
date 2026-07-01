"use client"

import { useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"
import Image from "next/image"
import gsap from "gsap"

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

      if (textRef.current) {
        tl.from(Array.from(textRef.current.children), {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.2,
        })
      }

      tl.from(
        photoRef.current,
        { x: 40, opacity: 0, duration: 1, ease: "power3.out" },
        "-=0.6"
      )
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
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Ambient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-orb" />
        <div className="absolute bottom-1/4 right-1/3 w-[350px] h-[350px] bg-accent/8 rounded-full blur-[100px] animate-orb-delay" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-5rem)]">

          {/* Text side */}
          <div ref={textRef} className="flex flex-col justify-center space-y-7 py-12 lg:py-0">
            <p className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">
              Arte Corporal Profesional
            </p>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold leading-[0.95] tracking-tight">
              Expresa tu
              <span className="block bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent mt-1">
                Identidad
              </span>
            </h1>

            <p className="text-lg text-foreground/55 leading-relaxed max-w-md">
              Modifica la personalidad de tu cuerpo mediante arte corporal. Trabajo aséptico, materiales estériles y joyería de alta calidad.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                size="lg"
                className="px-7 rounded-full shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 hover:scale-105"
                onClick={() => scrollToSection("portfolio")}
              >
                Ver Portfolio
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-7 rounded-full glass border-white/10 hover:bg-white/5 transition-all duration-300"
                onClick={() => scrollToSection("contacto")}
              >
                Agendar Cita
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-2">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.8)]" />
                <span className="text-xs text-foreground/40">Bioseguridad certificada</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary text-xs">✦</span>
                <span className="text-xs text-foreground/40">Joyería premium</span>
              </div>
            </div>

            <button
              onClick={() => scrollToSection("portfolio")}
              className="self-center lg:self-start text-foreground/25 hover:text-primary transition-colors duration-300 animate-float mt-4"
              aria-label="Scroll"
            >
              <ArrowDown size={24} />
            </button>
          </div>

          {/* Photo side */}
          <div ref={photoRef} className="relative flex items-center justify-center lg:justify-end py-8 lg:py-0">
            {/* Photo container */}
            <div className="relative w-full max-w-sm lg:max-w-md xl:max-w-lg">
              {/* Layered organic glow — bottom-heavy, asymmetric */}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-40 bg-primary/30 rounded-full blur-3xl" />
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1/2 h-20 bg-accent/20 rounded-full blur-2xl" />
              <div className="absolute top-1/2 -right-6 w-24 h-48 bg-primary/15 rounded-full blur-2xl" />

              {/* Photo frame */}
              <div className="relative rounded-2xl overflow-hidden">
                <Image
                  src="/artist.jpg"
                  alt="Artista de Shekta Body Piercing"
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover"
                  priority
                />
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background/60 to-transparent" />

                {/* Badge */}
                <a
                  href="https://www.instagram.com/shekta.bodypiercing/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-5 left-5 right-5 glass-card rounded-xl px-4 py-3 flex items-center gap-3 hover:bg-white/10 transition-colors duration-200 group"
                >
                  <div className="w-8 h-8 rounded-full glass-icon flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground/90">Sheila Sosa · @shekta.bodypiercing</p>
                    <p className="text-xs text-foreground/50">Piercera Profesional · Mar del Plata</p>
                  </div>
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
