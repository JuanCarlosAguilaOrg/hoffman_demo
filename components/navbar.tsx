'use client'

import Link from 'next/link'
import { ShoppingCart, Wrench, Search, Menu, X } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import { useState } from 'react'
import { categories } from '@/lib/mock-data'

export default function Navbar() {
  const { totalItems } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-secondary text-secondary-foreground shadow-md">
      {/* Top bar */}
      <div className="bg-foreground text-background text-xs py-1.5 text-center hidden md:block">
        Envío gratis en pedidos mayores a $999 &nbsp;·&nbsp; Soporte 24/7: 800-123-4567
      </div>

      <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="bg-brand rounded p-1">
            <Wrench className="h-5 w-5 text-brand-foreground" />
          </span>
          <span className="font-bold text-xl tracking-tight text-white">
            Indus<span className="text-brand">Tools</span>
          </span>
        </Link>

        {/* Search — desktop */}
        <div className="hidden md:flex flex-1 max-w-lg">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar herramientas..."
              className="w-full rounded bg-white/10 text-white placeholder:text-white/50 border border-white/20 pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-brand"
            />
          </div>
        </div>

        {/* Nav links — desktop */}
        <div className="hidden md:flex items-center gap-6 text-sm text-white/80">
          <Link href="/productos" className="hover:text-brand transition-colors">Productos</Link>
          <Link href="/productos" className="hover:text-brand transition-colors">Categorías</Link>
        </div>

        {/* Cart */}
        <Link href="/carrito" className="relative flex items-center gap-1.5 text-white hover:text-brand transition-colors">
          <ShoppingCart className="h-6 w-6" />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-brand text-brand-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {totalItems}
            </span>
          )}
          <span className="hidden md:inline text-sm font-medium">Carrito</span>
        </Link>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Abrir menú"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-secondary border-t border-white/10 px-4 pb-4">
          <div className="pt-3">
            <div className="relative w-full mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/50" />
              <input
                type="text"
                placeholder="Buscar herramientas..."
                className="w-full rounded bg-white/10 text-white placeholder:text-white/50 border border-white/20 pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-brand"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {categories.map(cat => (
                <Link
                  key={cat.id}
                  href={`/productos?categoria=${cat.slug}`}
                  className="text-white/80 text-sm py-2 hover:text-brand transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
