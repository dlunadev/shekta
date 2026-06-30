"use client"

import { useState, useEffect, useRef } from "react"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import gsap from "gsap"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.from(navRef.current, {
      y: -16,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
      delay: 0.2,
    })
  }, [])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setIsMobileMenuOpen(false)
  }

  const navLinks = [
    { label: "Portfolio", id: "portfolio" },
    { label: "Servicios", id: "servicios" },
    { label: "Productos", id: "productos" },
  ]

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50">
      {/* Desktop nav */}
      <div className="hidden md:flex items-center justify-between px-8 py-4">
        {/* Logo */}
        <button
          onClick={() => scrollToSection("hero")}
          className="flex items-center gap-2.5 group"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-primary/30 rounded-full blur-sm group-hover:blur-md transition-all duration-300" />
            <Image
              src="/logo-shekta.jpg"
              alt="SHEKTA"
              width={38}
              height={38}
              className="rounded-full border border-white/15 relative z-10"
            />
          </div>
          <span className="text-base font-bold tracking-[0.2em] text-white/90 group-hover:text-white transition-colors">
            SHEKTA
          </span>
        </button>

        {/* Center pill */}
        <div
          className={`flex items-center gap-1 px-2 py-1.5 rounded-full transition-all duration-500 ${
            isScrolled
              ? "bg-white/8 backdrop-blur-2xl border border-white/10 shadow-lg shadow-black/20"
              : "bg-white/5 backdrop-blur-md border border-white/8"
          }`}
        >
          {navLinks.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className="px-4 py-1.5 rounded-full text-sm font-medium text-white/70 hover:text-white hover:bg-white/8 transition-all duration-200"
            >
              {label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={() => scrollToSection("contacto")}
          className="px-5 py-2 rounded-full text-sm font-semibold bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-200 hover:scale-105"
        >
          Contacto
        </button>
      </div>

      {/* Mobile nav */}
      <div
        className={`md:hidden flex items-center justify-between px-5 py-3 transition-all duration-500 ${
          isScrolled || isMobileMenuOpen
            ? "bg-black/70 backdrop-blur-2xl border-b border-white/8"
            : "bg-transparent"
        }`}
      >
        <button onClick={() => scrollToSection("hero")} className="flex items-center gap-2">
          <Image
            src="/logo-shekta.jpg"
            alt="SHEKTA"
            width={34}
            height={34}
            className="rounded-full border border-white/15"
          />
          <span className="text-sm font-bold tracking-[0.2em] text-white/90">SHEKTA</span>
        </button>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-full bg-white/8 border border-white/10 text-white/80 hover:text-white transition-colors"
        >
          {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/80 backdrop-blur-2xl border-b border-white/8 px-5 pb-5 flex flex-col gap-1">
          {navLinks.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className="w-full text-left px-4 py-3 rounded-xl text-white/70 hover:text-white hover:bg-white/6 transition-all duration-200 text-sm font-medium"
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection("contacto")}
            className="mt-2 w-full py-3 rounded-xl text-sm font-semibold bg-primary text-white hover:bg-primary/90 transition-colors"
          >
            Contacto
          </button>
        </div>
      )}
    </nav>
  )
}
