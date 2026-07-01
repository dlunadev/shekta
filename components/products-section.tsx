"use client"

import { useRevealOnScroll } from "@/hooks/use-reveal-on-scroll"

const products = [
  {
    name: "Aros de Titanio",
    description: "Hipoalergénicos y duraderos",
    price: "Desde $25",
    image: "/placeholder.svg",
  },
  {
    name: "Studs de Titanio",
    description: "Hipoalergénicos, disponibles en varios colores",
    price: "Desde $20",
    image: "/placeholder.svg",
  },
  {
    name: "Barbells Personalizados",
    description: "Diseños únicos a medida",
    price: "Desde $30",
    image: "/placeholder.svg",
  },
  {
    name: "Clickers Premium",
    description: "Acero quirúrgico de alta calidad",
    price: "Desde $35",
    image: "/placeholder.svg",
  },
]

export function ProductsSection() {
  const headingRef = useRevealOnScroll<HTMLDivElement>({ y: 40, duration: 0.8 })
  const cardsRef = useRevealOnScroll<HTMLDivElement>({ y: 50, stagger: 0.1, duration: 0.65, threshold: 0.05 })

  return (
    <section id="productos" className="py-28 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] bg-accent/8 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto space-y-14">
          <div ref={headingRef} className="text-center space-y-3">
            <p className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">Colección</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Joyería Corporal</h2>
            <p className="text-foreground/50 max-w-md mx-auto leading-relaxed">
              Selección exclusiva de joyería. Materiales premium y diseños únicos.
            </p>
          </div>

          <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((product, index) => (
              <div
                key={index}
                className="glass-card glass-shimmer rounded-2xl overflow-hidden glow-primary-hover transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-foreground mb-1">{product.name}</h3>
                  <p className="text-xs text-foreground/50 mb-3">{product.description}</p>
                  <p className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {product.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
