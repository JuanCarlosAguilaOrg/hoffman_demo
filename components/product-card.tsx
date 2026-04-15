'use client'

import Link from 'next/link'
import { Star, ShoppingCart } from 'lucide-react'
import type { Product } from '@/lib/mock-data'
import { useCart } from '@/context/cart-context'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden flex flex-col group hover:shadow-lg transition-shadow">
      {/* Image placeholder */}
      <div className="relative bg-muted h-48 flex items-center justify-center overflow-hidden">
        <div className="flex flex-col items-center gap-1 text-muted-foreground">
          <div className="h-16 w-16 rounded border-2 border-dashed border-muted-foreground/40 flex items-center justify-center">
            <span className="text-xs font-medium">IMG</span>
          </div>
        </div>
        {product.badge && (
          <span className={`absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded ${product.badge === 'Oferta' ? 'bg-red-500 text-white' : product.badge === 'Nuevo' ? 'bg-blue-600 text-white' : 'bg-brand text-brand-foreground'}`}>
            {product.badge}
          </span>
        )}
        {product.originalPrice && (
          <span className="absolute top-2 right-2 text-xs font-bold px-2 py-0.5 rounded bg-red-100 text-red-600">
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div>
          <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
          <h3 className="font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-3.5 w-3.5 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/40'}`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-foreground">${product.price.toLocaleString('es-MX')}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice.toLocaleString('es-MX')}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-auto pt-1">
          <Link
            href={`/producto/${product.id}`}
            className="flex-1 text-center text-sm font-semibold py-2 px-3 rounded border border-border text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            Ver producto
          </Link>
          <button
            onClick={() => addItem(product)}
            className="p-2 rounded bg-primary text-primary-foreground hover:bg-[#e55e00] transition-colors"
            aria-label="Agregar al carrito"
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
