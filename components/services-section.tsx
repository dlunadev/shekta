"use client"

import { Sparkles, Shield, Clock, Award } from "lucide-react"
import { useRevealOnScroll } from "@/hooks/use-reveal-on-scroll"

const services = [
  {
    icon: Sparkles,
    title: "Piercings Personalizados",
    description: "Diseños únicos adaptados a tu estilo y anatomía. Asesoramiento profesional para elegir la mejor opción.",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Shield,
    title: "Máxima Higiene",
    description: "Equipos esterilizados y ambiente controlado. Cumplimos con todos los protocolos de seguridad sanitaria.",
    color: "from-blue-500/15 to-blue-500/5",
  },
  {
    icon: Clock,
    title: "Cuidado Post-Piercing",
    description: "Seguimiento completo y asesoramiento para una cicatrización óptima. Siempre disponibles para consultas.",
    color: "from-accent/20 to-accent/5",
  },
  {
    icon: Award,
    title: "Joyería Premium",
    description: "Materiales de alta calidad: titanio, oro, acero quirúrgico. Diseños exclusivos y piezas personalizadas.",
    color: "from-amber-500/15 to-amber-500/5",
  },
]

export function ServicesSection() {
  const headingRef = useRevealOnScroll<HTMLDivElement>({ y: 40, duration: 0.8 })
  const cardsRef = useRevealOnScroll<HTMLDivElement>({ y: 50, stagger: 0.12, duration: 0.7, threshold: 0.05 })

  return (
    <section id="servicios" className="py-28 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-primary/8 rounded-full blur-[100px] -translate-y-1/2" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto space-y-14">
          <div ref={headingRef} className="text-center space-y-3">
            <p className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">Lo que hacemos</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Nuestros Servicios</h2>
            <p className="text-foreground/50 max-w-md mx-auto leading-relaxed">
              Profesionalismo y calidad en cada detalle. Tu seguridad es nuestra prioridad.
            </p>
          </div>

          <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={index}
                  className="glass-card glass-shimmer rounded-2xl p-7 glow-primary-hover transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} glass-icon flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}>
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">{service.title}</h3>
                  <p className="text-sm text-foreground/50 leading-relaxed">{service.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
