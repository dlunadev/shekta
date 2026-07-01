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
              className="self-start text-foreground/25 hover:text-primary transition-colors duration-300 animate-float mt-4"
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

              {/* Photo frame — sin border cuadrado, solo el glow lo define */}
              <div className="relative rounded-2xl overflow-hidden">
                <Image
                  src="/artist.jpg"
                  alt="Artista de Shekta Body Piercing"
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover"
                  priority
                />
                {/* Subtle gradient overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background/60 to-transparent" />

                {/* Name badge */}
                <div className="absolute bottom-5 left-5 right-5 glass-card rounded-xl px-4 py-3 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                  <div>
                    <p className="text-xs font-semibold text-foreground/90">Piercera Profesional</p>
                    <p className="text-xs text-foreground/50">Mar del Plata, Argentina</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
