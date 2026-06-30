"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

interface RevealOptions {
  y?: number
  duration?: number
  stagger?: number
  delay?: number
  ease?: string
  threshold?: number
}

export function useRevealOnScroll<T extends Element>(options: RevealOptions = {}) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const {
      y = 40,
      duration = 0.7,
      stagger = 0,
      delay = 0,
      ease = "power3.out",
      threshold = 0.1,
    } = options

    // Set invisible state before observing
    const targets = stagger > 0 ? Array.from(el.children) : [el]
    gsap.set(targets, { opacity: 0, y })

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          delay,
          ease,
          clearProps: "all",
        })
        observer.disconnect()
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}
