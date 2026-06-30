import { Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="glass-nav border-t border-white/05">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            <div>
              <h3 className="text-xl font-bold tracking-widest bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-3">
                SHEKTA
              </h3>
              <p className="text-sm text-foreground/40 leading-relaxed max-w-xs">
                Arte corporal profesional con los más altos estándares de calidad e higiene.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground/40 mb-4">Navegación</h4>
              <ul className="space-y-2">
                {[
                  { label: "Portfolio", href: "#portfolio" },
                  { label: "Servicios", href: "#servicios" },
                  { label: "Productos", href: "#productos" },
                  { label: "Contacto", href: "#contacto" },
                ].map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className="text-sm text-foreground/40 hover:text-primary transition-colors duration-200">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground/40 mb-4">Síguenos</h4>
              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/shekta.bodypiercing/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl glass-icon flex items-center justify-center hover:scale-110 transition-transform duration-200"
                >
                  <Instagram className="w-4 h-4 text-primary" />
                </a>
                <a
                  href="https://www.facebook.com/share/177HhMaSvE/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl glass-icon flex items-center justify-center hover:scale-110 transition-transform duration-200"
                >
                  <Facebook className="w-4 h-4 text-primary" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/05 text-center">
            <p className="text-xs text-foreground/25">
              &copy; {new Date().getFullYear()} Shekta Piercings. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
