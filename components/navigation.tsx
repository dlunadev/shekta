"use client"

import { useState, useEffect, useRef } from "react"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import gsap from "gsap"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.1,
      })
      if (linksRef.current) {
        gsap.from(linksRef.current.children, {
          y: -10,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          delay: 0.4,
        })
      }
    })
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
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
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "glass-nav shadow-lg shadow-black/20" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 rounded-full blur-md group-hover:blur-lg transition-all duration-300" />
              <Image
                src="/logo-shekta.jpg"
                alt="SHEKTA"
                width={44}
                height={44}
                className="rounded-full border border-white/10 relative z-10 transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="text-xl font-bold tracking-widest bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              SHEKTA
            </span>
          </button>

          {/* Desktop links */}
          <div ref={linksRef} className="hidden md:flex items-center gap-1">
            {navLinks.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="px-4 py-2 rounded-full text-sm font-medium text-foreground/60 hover:text-foreground hover:bg-white/5 transition-all duration-200"
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection("contacto")}
              className="ml-3 px-5 py-2 rounded-full text-sm font-semibold glass-strong text-primary hover:bg-primary/10 border-primary/20 glow-primary-hover transition-all duration-200"
            >
              Contacto
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-full glass text-foreground/70 hover:text-foreground transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-1 border-t border-white/06 pt-4">
            {navLinks.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="w-full text-left px-4 py-3 rounded-xl text-foreground/70 hover:text-foreground hover:bg-white/05 transition-all duration-200"
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection("contacto")}
              className="mt-2 px-4 py-3 rounded-xl text-sm font-semibold glass-strong text-primary hover:bg-primary/10 transition-all duration-200"
            >
              Contacto
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
