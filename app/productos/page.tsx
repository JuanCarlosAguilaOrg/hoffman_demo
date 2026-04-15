export const dynamic = "force-dynamic";
'use client'
import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import ProductCard from '@/components/product-card'
import { products, categories } from '@/lib/mock-data'
import Link from 'next/link'

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Más relevantes' },
  { value: 'price-asc', label: 'Precio: menor a mayor' },
  { value: 'price-desc', label: 'Precio: mayor a menor' },
  { value: 'rating', label: 'Mejor calificados' },
]

export default function ProductosPage() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('categoria') ?? ''

  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 6000])
  const [sortBy, setSortBy] = useState('relevance')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const filtered = useMemo(() => {
    let result = [...products]
    if (selectedCategory) {
      result = result.filter(p => p.categorySlug === selectedCategory)
    }
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price)
    else if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price)
    else if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating)
    return result
  }, [selectedCategory, priceRange, sortBy])

  const activeCategory = categories.find(c => c.slug === selectedCategory)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-muted border-b border-border">
          <div className="max-w-7xl mx-auto px-4 py-3 text-sm text-muted-foreground flex items-center gap-1.5">
            <Link href="/" className="hover:text-foreground transition-colors">Inicio</Link>
            <span>/</span>
            <span className="text-foreground font-medium">
              {activeCategory ? activeCategory.name : 'Todos los productos'}
            </span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex gap-8">
            {/* SIDEBAR — desktop */}
            <aside className="hidden md:block w-60 shrink-0">
              <div className="bg-card border border-border rounded-lg p-5 sticky top-24">
                <h3 className="font-bold text-foreground mb-4">Filtros</h3>

                {/* Categories */}
                <div className="mb-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">Categoría</p>
                  <ul className="space-y-1">
                    <li>
                      <button
                        onClick={() => setSelectedCategory('')}
                        className={`w-full text-left text-sm px-2 py-1.5 rounded transition-colors ${!selectedCategory ? 'bg-brand/10 text-brand font-semibold' : 'text-foreground hover:bg-muted'}`}
                      >
                        Todas las categorías
                      </button>
                    </li>
                    {categories.map(cat => (
                      <li key={cat.id}>
                        <button
                          onClick={() => setSelectedCategory(cat.slug)}
                          className={`w-full text-left text-sm px-2 py-1.5 rounded transition-colors flex items-center justify-between ${selectedCategory === cat.slug ? 'bg-brand/10 text-brand font-semibold' : 'text-foreground hover:bg-muted'}`}
                        >
                          <span>{cat.name}</span>
                          <span className="text-xs text-muted-foreground">{cat.count}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">Precio máximo</p>
                  <input
                    type="range"
                    min={0}
                    max={6000}
                    step={100}
                    value={priceRange[1]}
                    onChange={e => setPriceRange([0, Number(e.target.value)])}
                    className="w-full accent-brand"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>$0</span>
                    <span className="font-semibold text-foreground">${priceRange[1].toLocaleString('es-MX')}</span>
                  </div>
                </div>

                {/* Clear filters */}
                {(selectedCategory || priceRange[1] < 6000) && (
                  <button
                    onClick={() => { setSelectedCategory(''); setPriceRange([0, 6000]) }}
                    className="w-full text-sm text-brand hover:underline flex items-center gap-1"
                  >
                    <X className="h-3.5 w-3.5" />
                    Limpiar filtros
                  </button>
                )}
              </div>
            </aside>

            {/* MAIN CONTENT */}
            <div className="flex-1 min-w-0">
              {/* Header row */}
              <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                <div>
                  <h1 className="text-xl font-bold text-foreground">
                    {activeCategory ? activeCategory.name : 'Todos los productos'}
                  </h1>
                  <p className="text-sm text-muted-foreground mt-0.5">{filtered.length} productos encontrados</p>
                </div>
                <div className="flex items-center gap-3">
                  {/* Mobile filter toggle */}
                  <button
                    className="md:hidden flex items-center gap-1.5 text-sm border border-border rounded px-3 py-2 text-foreground"
                    onClick={() => setSidebarOpen(true)}
                  >
                    <SlidersHorizontal className="h-4 w-4" />
                    Filtros
                  </button>
                  {/* Sort */}
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={e => setSortBy(e.target.value)}
                      className="appearance-none border border-border rounded px-3 py-2 text-sm pr-8 text-foreground bg-card focus:outline-none focus:border-brand"
                    >
                      {SORT_OPTIONS.map(o => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
              </div>

              {/* Grid */}
              {filtered.length === 0 ? (
                <div className="text-center py-20 text-muted-foreground">
                  <p className="text-lg font-semibold mb-2">Sin resultados</p>
                  <p className="text-sm">Intenta ajustar los filtros de búsqueda.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {filtered.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile sidebar drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-72 bg-card h-full overflow-y-auto p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-foreground">Filtros</h3>
              <button onClick={() => setSidebarOpen(false)} aria-label="Cerrar filtros">
                <X className="h-5 w-5 text-foreground" />
              </button>
            </div>
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">Categoría</p>
              <ul className="space-y-1">
                <li>
                  <button onClick={() => { setSelectedCategory(''); setSidebarOpen(false) }}
                    className={`w-full text-left text-sm px-2 py-1.5 rounded ${!selectedCategory ? 'bg-brand/10 text-brand font-semibold' : 'hover:bg-muted'}`}>
                    Todas
                  </button>
                </li>
                {categories.map(cat => (
                  <li key={cat.id}>
                    <button onClick={() => { setSelectedCategory(cat.slug); setSidebarOpen(false) }}
                      className={`w-full text-left text-sm px-2 py-1.5 rounded ${selectedCategory === cat.slug ? 'bg-brand/10 text-brand font-semibold' : 'hover:bg-muted'}`}>
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">Precio máximo</p>
              <input type="range" min={0} max={6000} step={100} value={priceRange[1]}
                onChange={e => setPriceRange([0, Number(e.target.value)])}
                className="w-full accent-brand" />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>$0</span>
                <span className="font-semibold text-foreground">${priceRange[1].toLocaleString('es-MX')}</span>
              </div>
            </div>
          </aside>
        </div>
      )}

      <Footer />
    </div>
  )
}
