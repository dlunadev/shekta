"use client"

import { useState, useRef, useEffect } from "react"
import gsap from "gsap"
import { useRevealOnScroll } from "@/hooks/use-reveal-on-scroll"

const portfolioItems = [
  { id: 1, title: "Helix Orbital", category: "Oreja", image: "/placeholder.svg" },
  { id: 2, title: "Septum Clicker", category: "Nariz", image: "/placeholder.svg" },
  { id: 3, title: "Industrial Bar", category: "Oreja", image: "/placeholder.svg" },
  { id: 4, title: "Labret Vertical", category: "Labio", image: "/placeholder.svg" },
  { id: 5, title: "Conch Hoop", category: "Oreja", image: "/placeholder.svg" },
  { id: 6, title: "Nostril Stud", category: "Nariz", image: "/placeholder.svg" },
]

export function PortfolioGrid() {
  const [filter, setFilter] = useState("Todos")
  const gridRef = useRef<HTMLDivElement>(null)
  const headingRef = useRevealOnScroll<HTMLDivElement>({ y: 40, duration: 0.8 })
  const filtersRef = useRevealOnScroll<HTMLDivElement>({ y: 20, stagger: 0.08, duration: 0.5 })

  const categories = ["Todos", "Oreja", "Nariz", "Labio"]
  const filteredItems = filter === "Todos" ? portfolioItems : portfolioItems.filter((i) => i.category === filter)

  useEffect(() => {
    if (!gridRef.current) return
    const cards = gridRef.current.querySelectorAll(".portfolio-card")
    gsap.fromTo(
      cards,
      { y: 40, opacity: 0, scale: 0.97 },
      { y: 0, opacity: 1, scale: 1, stagger: 0.07, duration: 0.55, ease: "power3.out" }
    )
  }, [filter])

  return (
    <section id="portfolio" className="py-28">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div ref={headingRef} className="text-center space-y-3">
            <p className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">Galería</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Nuestros Trabajos</h2>
            <p className="text-foreground/50 max-w-md mx-auto leading-relaxed">
              Cada piercing es único. Precisión y cuidado en cada detalle.
            </p>
          </div>

          <div ref={filtersRef} className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  filter === cat
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "glass text-foreground/60 hover:text-foreground hover:bg-white/08"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="portfolio-card group relative overflow-hidden rounded-2xl glass-card glass-shimmer glow-primary-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-xs text-primary font-semibold tracking-widest uppercase">{item.category}</p>
                  <p className="text-white font-semibold mt-0.5">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
