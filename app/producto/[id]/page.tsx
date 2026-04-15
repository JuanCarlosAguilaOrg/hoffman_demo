'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams, notFound } from 'next/navigation'
import Link from 'next/link'
import {
  Star, Minus, Plus, ShoppingCart, Zap, Truck, ShieldCheck, Check, ChevronRight
} from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import ProductCard from '@/components/product-card'
import { getProductById, products } from '@/lib/mock-data'
import { useCart } from '@/context/cart-context'

export default function ProductDetailPage() {
  const params = useParams()
  const id = typeof params.id === 'string' ? params.id : params.id?.[0]
  const product = id ? getProductById(id) : undefined

  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)
  const [stickyVisible, setStickyVisible] = useState(false)
  const mainCTARef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setStickyVisible(!entry.isIntersecting),
      { threshold: 0 }
    )
    if (mainCTARef.current) observer.observe(mainCTARef.current)
    return () => observer.disconnect()
  }, [])

  if (!product) {
    notFound()
  }

  const relatedProducts = product.relatedIds
    ? product.relatedIds.map(rid => products.find(p => p.id === rid)).filter(Boolean)
    : []

  const handleAddToCart = () => {
    addItem(product, quantity)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleBuyNow = () => {
    addItem(product, quantity)
  }

  const savings = product.originalPrice ? product.originalPrice - product.price : 0

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-muted border-b border-border">
          <div className="max-w-7xl mx-auto px-4 py-3 text-sm text-muted-foreground flex items-center gap-1.5 flex-wrap">
            <Link href="/" className="hover:text-foreground transition-colors">Inicio</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/productos" className="hover:text-foreground transition-colors">Productos</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href={`/productos?categoria=${product.categorySlug}`} className="hover:text-foreground transition-colors">{product.category}</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium line-clamp-1">{product.name}</span>
          </div>
        </div>

        {/* PRODUCT MAIN */}
        <section className="max-w-7xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* LEFT: Image */}
            <div>
              <div className="bg-muted rounded-xl border border-border h-96 md:h-[480px] flex flex-col items-center justify-center gap-3 text-muted-foreground sticky top-24">
                {product.badge && (
                  <div className="absolute top-4 left-4">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded ${product.badge === 'Oferta' ? 'bg-red-500 text-white' : product.badge === 'Nuevo' ? 'bg-blue-600 text-white' : 'bg-brand text-brand-foreground'}`}>
                      {product.badge}
                    </span>
                  </div>
                )}
                <div className="h-24 w-24 rounded-xl border-2 border-dashed border-muted-foreground/30 flex items-center justify-center">
                  <span className="text-sm font-medium">IMG</span>
                </div>
                <p className="text-sm">Imagen del producto</p>
                {/* Thumbnail row */}
                <div className="flex gap-2 mt-4">
                  {[1, 2, 3].map(i => (
                    <button key={i} className="h-12 w-12 rounded border-2 border-border bg-background flex items-center justify-center text-xs text-muted-foreground hover:border-brand transition-colors">
                      {i}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: Info */}
            <div className="flex flex-col gap-5">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{product.category}</p>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground leading-tight text-balance">
                  {product.name}
                </h1>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/30'}`} />
                  ))}
                </div>
                <span className="text-sm font-semibold text-foreground">{product.rating}</span>
                <span className="text-sm text-muted-foreground">({product.reviewCount} reseñas)</span>
              </div>

              {/* Price */}
              <div className="bg-muted/50 rounded-lg p-4">
                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="text-4xl font-black text-foreground">${product.price.toLocaleString('es-MX')}</span>
                  {product.originalPrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      ${product.originalPrice.toLocaleString('es-MX')}
                    </span>
                  )}
                  {savings > 0 && (
                    <span className="text-sm font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">
                      Ahorra ${savings.toLocaleString('es-MX')}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-1">IVA incluido · Hasta 12 MSI disponibles</p>
              </div>

              {/* Benefits */}
              <div>
                <p className="font-semibold text-foreground mb-3">Características principales:</p>
                <ul className="space-y-2">
                  {product.benefits.map(b => (
                    <li key={b} className="flex items-start gap-2 text-sm text-foreground">
                      <Check className="h-4 w-4 text-brand shrink-0 mt-0.5" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4">
                <p className="text-sm font-semibold text-foreground">Cantidad:</p>
                <div className="flex items-center border border-border rounded overflow-hidden">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="px-3 py-2 hover:bg-muted transition-colors text-foreground"
                    aria-label="Reducir cantidad"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-5 py-2 font-semibold text-foreground border-x border-border min-w-[3rem] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                    className="px-3 py-2 hover:bg-muted transition-colors text-foreground"
                    aria-label="Aumentar cantidad"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <span className="text-xs text-muted-foreground">{product.stock} disponibles</span>
              </div>

              {/* CTAs */}
              <div ref={mainCTARef} className="flex flex-col gap-3">
                <Link
                  href="/checkout"
                  onClick={handleBuyNow}
                  className="w-full bg-brand text-brand-foreground font-bold py-4 rounded text-base text-center hover:bg-[#e55e00] transition-colors flex items-center justify-center gap-2"
                >
                  <Zap className="h-5 w-5" />
                  Comprar ahora
                </Link>
                <button
                  onClick={handleAddToCart}
                  className={`w-full font-semibold py-4 rounded text-base border-2 flex items-center justify-center gap-2 transition-all ${addedToCart ? 'bg-green-50 border-green-500 text-green-700' : 'border-foreground text-foreground hover:border-brand hover:text-brand'}`}
                >
                  {addedToCart ? (
                    <><Check className="h-5 w-5" /> ¡Agregado al carrito!</>
                  ) : (
                    <><ShoppingCart className="h-5 w-5" /> Agregar al carrito</>
                  )}
                </button>
              </div>

              {/* Trust indicators */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 bg-muted rounded-lg p-3">
                  <Truck className="h-5 w-5 text-brand shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-foreground">Entrega en 24–48h</p>
                    <p className="text-xs text-muted-foreground">Envío a todo México</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-muted rounded-lg p-3">
                  <ShieldCheck className="h-5 w-5 text-brand shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-foreground">Compra segura</p>
                    <p className="text-xs text-muted-foreground">Pago cifrado SSL</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FREQUENTLY BOUGHT TOGETHER */}
        {relatedProducts.length > 0 && (
          <section className="bg-muted/50 py-12">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-xl font-bold text-foreground mb-6">Frecuentemente comprados juntos</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {relatedProducts.map(p => p && <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* STICKY CTA — appears when main CTAs scroll out of view */}
      {stickyVisible && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border shadow-lg px-4 py-3 flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-foreground text-sm truncate">{product.name}</p>
            <p className="text-brand font-bold">${product.price.toLocaleString('es-MX')}</p>
          </div>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 border-2 border-foreground text-foreground font-semibold px-4 py-2.5 rounded text-sm hover:border-brand hover:text-brand transition-colors shrink-0"
          >
            <ShoppingCart className="h-4 w-4" />
            Carrito
          </button>
          <Link
            href="/checkout"
            onClick={handleBuyNow}
            className="bg-brand text-brand-foreground font-bold px-5 py-2.5 rounded text-sm hover:bg-[#e55e00] transition-colors shrink-0"
          >
            Comprar ahora
          </Link>
        </div>
      )}

      <Footer />
    </div>
  )
}
