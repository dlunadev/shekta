"use client"

import { Instagram, MapPin, Phone, Facebook } from "lucide-react"
import { useRevealOnScroll } from "@/hooks/use-reveal-on-scroll"

const contactInfo = [
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Brown esq. Dorrego\nMar del Plata, Argentina",
    href: null,
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: "223 603 7932",
    href: "https://wa.me/542236037932",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@shekta.bodypiercing",
    href: "https://www.instagram.com/shekta.bodypiercing/",
  },
  {
    icon: Facebook,
    label: "Facebook",
    value: "Shekta Body Piercing",
    href: "https://www.facebook.com/share/177HhMaSvE/",
  },
]

export function ContactSection() {
  const headingRef = useRevealOnScroll<HTMLDivElement>({ y: 40, duration: 0.8 })
  const contentRef = useRevealOnScroll<HTMLDivElement>({ y: 40, stagger: 0.15, duration: 0.7, threshold: 0.05 })

  return (
    <section id="contacto" className="py-28 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-primary/8 rounded-full blur-[100px] -translate-y-1/2" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto space-y-14">
          <div ref={headingRef} className="text-center space-y-3">
            <p className="text-primary text-xs tracking-[0.3em] uppercase font-semibold">Hablemos</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Contacto</h2>
            <p className="text-foreground/50 max-w-md mx-auto leading-relaxed">
              Listos para crear tu próximo piercing. Comencemos tu transformación.
            </p>
          </div>

          <div ref={contentRef} className="grid md:grid-cols-2 gap-6">
            <div className="glass-card rounded-2xl p-7 space-y-6">
              <h3 className="text-lg font-semibold text-foreground">Información de Contacto</h3>
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-xl glass-icon flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/40 font-medium uppercase tracking-wider mb-1">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-foreground/70 hover:text-primary transition-colors duration-200"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-foreground/70 whitespace-pre-line">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-card rounded-2xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3143.8234567890123!2d-57.5574!3d-38.0054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9584dc3b1e8c5555%3A0x1234567890abcdef!2sRivadavia%203188%2C%20Mar%20del%20Plata%2C%20Provincia%20de%20Buenos%20Aires%2C%20Argentina!5e0!3m2!1ses!2sus!4v1234567890123!5m2!1ses!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "380px", filter: "invert(0.9) hue-rotate(180deg) saturate(0.4) brightness(0.85)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Shekta Body Piercing"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
