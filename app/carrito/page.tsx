'use client'

import Link from 'next/link'
import { Minus, Plus, Trash2, ShoppingBag, Truck, ShieldCheck, ChevronRight } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { useCart } from '@/context/cart-context'
import { FREE_SHIPPING_THRESHOLD } from '@/lib/mock-data'

const SHIPPING_COST = 149

export default function CarritoPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCart()

  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
  const total = subtotal + shippingCost

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-muted border-b border-border">
          <div className="max-w-7xl mx-auto px-4 py-3 text-sm text-muted-foreground flex items-center gap-1.5">
            <Link href="/" className="hover:text-foreground transition-colors">Inicio</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">Carrito de compras</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-10">
          <h1 className="text-2xl font-bold text-foreground mb-8">
            Carrito de compras
            {items.length > 0 && <span className="text-muted-foreground font-normal text-base ml-2">({items.length} {items.length === 1 ? 'producto' : 'productos'})</span>}
          </h1>

          {items.length === 0 ? (
            /* Empty state */
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-muted mb-6">
                <ShoppingBag className="h-10 w-10 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">Tu carrito está vacío</h2>
              <p className="text-muted-foreground mb-8">Explora nuestro catálogo y agrega los productos que necesitas.</p>
              <Link href="/productos" className="bg-brand text-brand-foreground font-bold px-8 py-3.5 rounded hover:bg-[#e55e00] transition-colors">
                Explorar productos
              </Link>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-8">
              {/* LEFT: Items list */}
              <div className="flex-1 min-w-0">
                {/* Free shipping progress */}
                <div className="bg-card border border-border rounded-lg p-4 mb-4">
                  {freeShippingRemaining === 0 ? (
                    <div className="flex items-center gap-2 text-sm">
                      <Truck className="h-5 w-5 text-green-600" />
                      <span className="font-semibold text-green-700">¡Tienes envío gratis!</span>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center gap-2 text-sm mb-2">
                        <Truck className="h-4 w-4 text-brand" />
                        <span className="text-foreground">
                          Te faltan{' '}
                          <strong className="text-brand">${freeShippingRemaining.toLocaleString('es-MX')}</strong>
                          {' '}para envío gratis
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-brand rounded-full transition-all duration-500"
                          style={{ width: `${freeShippingProgress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Item rows */}
                <div className="space-y-3">
                  {items.map(({ product, quantity }) => (
                    <div key={product.id} className="bg-card border border-border rounded-lg p-4 flex gap-4">
                      {/* Image placeholder */}
                      <div className="h-20 w-20 bg-muted rounded-lg shrink-0 flex items-center justify-center text-xs text-muted-foreground font-medium border border-dashed border-muted-foreground/30">
                        IMG
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs text-muted-foreground">{product.category}</p>
                            <Link href={`/producto/${product.id}`} className="font-semibold text-foreground text-sm hover:text-brand transition-colors line-clamp-2 leading-snug">
                              {product.name}
                            </Link>
                          </div>
                          <button
                            onClick={() => removeItem(product.id)}
                            className="text-muted-foreground hover:text-destructive transition-colors shrink-0 p-1"
                            aria-label="Eliminar producto"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-3 flex-wrap gap-3">
                          {/* Quantity */}
                          <div className="flex items-center border border-border rounded overflow-hidden">
                            <button
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              className="px-2.5 py-1.5 hover:bg-muted transition-colors text-foreground"
                              aria-label="Reducir"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="px-3 py-1.5 font-semibold text-foreground border-x border-border min-w-[2.5rem] text-center text-sm">
                              {quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                              className="px-2.5 py-1.5 hover:bg-muted transition-colors text-foreground"
                              aria-label="Aumentar"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <p className="font-bold text-foreground">
                              ${(product.price * quantity).toLocaleString('es-MX')}
                            </p>
                            {quantity > 1 && (
                              <p className="text-xs text-muted-foreground">
                                ${product.price.toLocaleString('es-MX')} c/u
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4">
                  <Link href="/productos" className="text-sm text-brand hover:underline font-semibold flex items-center gap-1">
                    + Seguir comprando
                  </Link>
                </div>
              </div>

              {/* RIGHT: Summary */}
              <aside className="w-full lg:w-80 shrink-0">
                <div className="bg-card border border-border rounded-lg p-5 sticky top-24">
                  <h2 className="font-bold text-foreground mb-5 text-lg">Resumen del pedido</h2>

                  <div className="space-y-3 text-sm mb-5">
                    <div className="flex justify-between text-foreground">
                      <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} artículos)</span>
                      <span className="font-semibold">${subtotal.toLocaleString('es-MX')}</span>
                    </div>
                    <div className="flex justify-between text-foreground">
                      <span>Envío</span>
                      {shippingCost === 0 ? (
                        <span className="font-semibold text-green-600">Gratis</span>
                      ) : (
                        <span className="font-semibold">${shippingCost.toLocaleString('es-MX')}</span>
                      )}
                    </div>
                    <div className="border-t border-border pt-3 flex justify-between font-bold text-foreground text-base">
                      <span>Total</span>
                      <span>${total.toLocaleString('es-MX')}</span>
                    </div>
                  </div>

                  <Link
                    href="/checkout"
                    className="w-full bg-brand text-brand-foreground font-bold py-4 rounded text-base flex items-center justify-center gap-2 hover:bg-[#e55e00] transition-colors"
                  >
                    Continuar compra
                    <ChevronRight className="h-5 w-5" />
                  </Link>

                  {/* Trust */}
                  <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-brand" />
                    Pago 100% seguro y protegido
                  </div>

                  <div className="mt-4 border-t border-border pt-4">
                    <p className="text-xs text-muted-foreground mb-2 font-semibold">Métodos de pago aceptados:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {['VISA', 'MC', 'AMEX', 'OXXO', 'SPEI'].map(m => (
                        <span key={m} className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded border border-border font-mono">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
