import Link from 'next/link'
import { Truck, CreditCard, ShieldCheck, Headset, ChevronRight } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import ProductCard from '@/components/product-card'
import { categories, products, getFeaturedProducts } from '@/lib/mock-data'

const benefits = [
  {
    icon: Truck,
    title: 'Envío rápido',
    desc: 'Entrega en 24–48 horas hábiles a todo el país',
  },
  {
    icon: CreditCard,
    title: 'Meses sin intereses',
    desc: 'Hasta 12 MSI con tarjetas participantes',
  },
  {
    icon: ShieldCheck,
    title: 'Calidad garantizada',
    desc: 'Todos nuestros productos tienen garantía de fábrica',
  },
  {
    icon: Headset,
    title: 'Soporte 24/7',
    desc: 'Equipo experto disponible para ayudarte',
  },
]

export default function HomePage() {
  const featured = getFeaturedProducts()
  const bestSellers = products.slice(0, 8)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* HERO */}
        <section className="bg-secondary text-secondary-foreground">
          <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 text-center md:text-left">
              <span className="inline-block bg-brand/20 text-brand text-xs font-bold uppercase tracking-widest px-3 py-1 rounded mb-4">
                Herramientas profesionales
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance text-white mb-5">
                Compra herramientas industriales con{' '}
                <span className="text-brand">entrega rápida</span>
              </h1>
              <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-xl">
                Más de 500 productos industriales de las mejores marcas. Envío en 24–48 horas, pagos en cuotas y garantía de calidad.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  href="/productos"
                  className="bg-brand text-brand-foreground font-bold px-8 py-4 rounded text-base hover:bg-[#e55e00] transition-colors inline-block text-center"
                >
                  Explorar productos
                </Link>
                <Link
                  href="/productos"
                  className="border border-white/30 text-white font-semibold px-8 py-4 rounded text-base hover:border-brand hover:text-brand transition-colors inline-block text-center"
                >
                  Ver categorías
                </Link>
              </div>
              {/* Trust pills */}
              <div className="flex flex-wrap gap-3 justify-center md:justify-start mt-8">
                {['Entrega en 24h', '12 MSI', 'Garantía de fábrica', 'Soporte experto'].map(t => (
                  <span key={t} className="text-xs text-white/60 bg-white/10 px-3 py-1 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            {/* Hero visual placeholder */}
            <div className="flex-1 flex justify-center md:justify-end">
              <div className="w-72 h-72 md:w-96 md:h-80 rounded-xl bg-white/10 border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-2 text-white/30">
                <div className="text-5xl font-black">IMG</div>
                <span className="text-sm">Hero image</span>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 py-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {benefits.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-3">
                  <div className="shrink-0 bg-brand/10 rounded-lg p-2.5">
                    <Icon className="h-5 w-5 text-brand" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{title}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="max-w-7xl mx-auto px-4 py-14">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">Categorías</h2>
            <Link href="/productos" className="text-sm text-brand font-semibold flex items-center gap-1 hover:underline">
              Ver todo <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(cat => (
              <Link
                key={cat.id}
                href={`/productos?categoria=${cat.slug}`}
                className="group border border-border rounded-lg p-4 flex flex-col items-center gap-2 text-center hover:border-brand hover:shadow-md transition-all bg-card"
              >
                <div className="h-12 w-12 rounded-lg bg-muted group-hover:bg-brand/10 transition-colors flex items-center justify-center">
                  <span className="text-xs font-bold text-muted-foreground group-hover:text-brand">IMG</span>
                </div>
                <p className="text-xs font-semibold text-foreground leading-tight">{cat.name}</p>
                <span className="text-xs text-muted-foreground">{cat.count} productos</span>
              </Link>
            ))}
          </div>
        </section>

        {/* BEST SELLERS */}
        <section className="bg-muted/50 py-14">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Más vendidos</h2>
                <p className="text-muted-foreground text-sm mt-1">Los favoritos de nuestros clientes</p>
              </div>
              <Link href="/productos" className="text-sm text-brand font-semibold flex items-center gap-1 hover:underline">
                Ver todos <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {bestSellers.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* BANNER */}
        <section className="max-w-7xl mx-auto px-4 py-14">
          <div className="bg-secondary rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white text-balance mb-2">
                ¿Eres empresa o distribuidor?
              </h2>
              <p className="text-white/70 text-sm leading-relaxed">
                Contáctanos para precios especiales por volumen y condiciones de crédito exclusivas.
              </p>
            </div>
            <Link
              href="/productos"
              className="shrink-0 bg-brand text-brand-foreground font-bold px-8 py-3.5 rounded hover:bg-[#e55e00] transition-colors text-sm whitespace-nowrap"
            >
              Solicitar cotización
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
