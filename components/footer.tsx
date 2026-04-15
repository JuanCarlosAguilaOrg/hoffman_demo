import Link from 'next/link'
import { Wrench, Shield, Truck, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-brand rounded p-1">
                <Wrench className="h-4 w-4 text-brand-foreground" />
              </span>
              <span className="font-bold text-lg text-white">
                Indus<span className="text-brand">Tools</span>
              </span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Tu proveedor de confianza en herramientas industriales con más de 15 años de experiencia.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wide">Productos</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><Link href="/productos?categoria=taladros" className="hover:text-brand transition-colors">Taladros y Brocas</Link></li>
              <li><Link href="/productos?categoria=soldadura" className="hover:text-brand transition-colors">Soldadura</Link></li>
              <li><Link href="/productos?categoria=medicion" className="hover:text-brand transition-colors">Medición y Nivel</Link></li>
              <li><Link href="/productos?categoria=corte" className="hover:text-brand transition-colors">Herramientas de Corte</Link></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wide">Empresa</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><Link href="#" className="hover:text-brand transition-colors">Sobre nosotros</Link></li>
              <li><Link href="#" className="hover:text-brand transition-colors">Política de envíos</Link></li>
              <li><Link href="#" className="hover:text-brand transition-colors">Devoluciones</Link></li>
              <li><Link href="#" className="hover:text-brand transition-colors">Contacto</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wide">Contacto</h4>
            <div className="space-y-3 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand shrink-0" />
                <span>800-123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-brand shrink-0" />
                <span>Compra 100% segura</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-brand shrink-0" />
                <span>Envío en 24–48h</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© 2026 IndusTools. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <span>Aviso de privacidad</span>
            <span>Términos y condiciones</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
