import Link from 'next/link'
import { CheckCircle, Truck, ShieldCheck, Package } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

export default function ConfirmacionPage() {
  const orderNumber = `IT-${Math.floor(100000 + Math.random() * 900000)}`

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="max-w-lg w-full text-center">
          {/* Success icon */}
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>

          <h1 className="text-3xl font-bold text-foreground mb-3">¡Pedido confirmado!</h1>
          <p className="text-muted-foreground text-base leading-relaxed mb-2">
            Gracias por tu compra. Recibirás un correo de confirmación en breve.
          </p>
          <div className="inline-block bg-muted rounded-lg px-4 py-2 mb-8">
            <span className="text-sm text-muted-foreground">Número de pedido: </span>
            <span className="font-bold text-foreground font-mono">{orderNumber}</span>
          </div>

          {/* Info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {[
              { icon: Package, title: 'Preparando pedido', desc: 'Tu pedido está siendo procesado' },
              { icon: Truck, title: 'Envío en 24–48h', desc: 'Te notificaremos el tracking' },
              { icon: ShieldCheck, title: 'Compra segura', desc: 'Tu pago fue procesado' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-card border border-border rounded-lg p-4 text-left">
                <Icon className="h-6 w-6 text-brand mb-2" />
                <p className="font-semibold text-foreground text-sm">{title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="bg-brand text-brand-foreground font-bold px-8 py-3.5 rounded hover:bg-[#e55e00] transition-colors"
            >
              Volver al inicio
            </Link>
            <Link
              href="/productos"
              className="border-2 border-foreground text-foreground font-semibold px-8 py-3.5 rounded hover:border-brand hover:text-brand transition-colors"
            >
              Seguir comprando
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
