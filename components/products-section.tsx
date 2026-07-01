"use client"

import { useRevealOnScroll } from "@/hooks/use-reveal-on-scroll"

const materials = [
  {
    material: "Titanio",
    badge: "Recomendado",
    description: "Hipoalergénico, liviano y disponible en múltiples colores anodizados. Ideal para piercings nuevos y pieles sensibles.",
    price: "Desde $15.000",
    features: ["Hipoalergénico", "Liviano", "Varios colores", "ASTM F136"],
    highlight: true,
  },
  {
    material: "Acero Quirúrgico",
    badge: null,
    description: "Material resistente y de alta durabilidad. Acabado pulido y brillante, perfecto para piercings ya cicatrizados.",
    price: "+$10.000",
    features: ["Alta durabilidad", "Acabado pulido", "Resistente", "ASTM F138"],
    highlight: false,
  },
]

export function ProductsSection() {
  const headingRef = useRevealOnScroll<HTMLDivElement>({ y: 40, duration: 0.8 })
  const cardsRef = useRevealOnScroll<HTMLDivElement>({ y: 50, stagger: 0.15, duration: 0.7, threshold: 0.05 })

  return (
    <section id="productos" className="py-28 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] bg-accent/8 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto space-y-14">
          <div ref={headingRef} className="text-center space-y-3">
            <p className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">Joyería</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Materiales</h2>
            <p className="text-foreground/50 max-w-md mx-auto leading-relaxed">
              Trabajamos con los mejores materiales para garantizar tu seguridad y comodidad.
            </p>
          </div>

          <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {materials.map((item, index) => (
              <div
                key={index}
                className={`relative glass-card rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                  item.highlight ? "border border-primary/30 glow-primary" : ""
                }`}
              >
                {item.badge && (
                  <span className="absolute top-5 right-5 text-xs font-semibold px-3 py-1 rounded-full bg-primary/15 text-primary border border-primary/20">
                    {item.badge}
                  </span>
                )}

                <div className="space-y-5">
                  <div>
                    <p className="text-xs text-foreground/40 uppercase tracking-widest mb-1">Material</p>
                    <h3 className="text-2xl font-bold text-foreground">{item.material}</h3>
                  </div>

                  <p className="text-sm text-foreground/50 leading-relaxed">{item.description}</p>

                  <ul className="space-y-2">
                    {item.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-foreground/60">
                        <span className="text-primary text-xs">✦</span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 border-t border-white/6">
                    <p className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      {item.price}
                    </p>
                    {index === 1 && (
                      <p className="text-xs text-foreground/40 mt-1">sobre el precio base en titanio</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
