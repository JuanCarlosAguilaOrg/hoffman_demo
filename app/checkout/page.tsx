'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ShieldCheck, CreditCard, Building2, ChevronRight, Lock, Check, Truck, AlertCircle } from 'lucide-react'
import Navbar from '@/components/navbar'
import { useCart } from '@/context/cart-context'

const FREE_SHIPPING_THRESHOLD = 999
const SHIPPING_COST = 149

// Mock user database
const mockUsers = [
  {
    email: 'demo@user.com',
    password: '123456',
    nombre: 'Juan',
    apellidos: 'Pérez',
    direccion: 'Calle Demo 123',
    ciudad: 'CDMX',
    cp: '01000',
    telefono: '5512345678',
  },
]

type PaymentMethod = 'card' | 'transfer'
type CheckoutMode = 'guest' | 'login' | 'register'

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()
  const router = useRouter()

  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
  const total = subtotal + shippingCost

  // Main checkout state
  const [checkoutMode, setCheckoutMode] = useState<CheckoutMode>('guest')
  const [user, setUser] = useState<typeof mockUsers[0] | null>(null)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Unified form data for checkout
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    email: '',
    telefono: '',
    direccion: '',
    ciudad: '',
    cp: '',
    password: '',
    confirmPassword: '',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: '',
  })

  // Load form data from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('checkoutData')
    if (saved) {
      try {
        setFormData(JSON.parse(saved))
      } catch (e) {
        console.error('Error loading saved checkout data', e)
      }
    }
  }, [])

  // Save form data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('checkoutData', JSON.stringify(formData))
  }, [formData])

  // Auto-fill form when user logs in
  useEffect(() => {
    if (user && checkoutMode === 'guest') {
      setFormData(prev => ({
        ...prev,
        nombre: user.nombre,
        apellidos: user.apellidos,
        email: user.email,
        telefono: user.telefono,
        direccion: user.direccion,
        ciudad: user.ciudad,
        cp: user.cp,
      }))
    }
  }, [user, checkoutMode])

  // Handle form input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  // Handle login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Simulate API delay
    setTimeout(() => {
      const foundUser = mockUsers.find(
        u => u.email === formData.email && u.password === formData.password
      )

      if (foundUser) {
        setUser(foundUser)
        setFormData(prev => ({
          ...prev,
          nombre: foundUser.nombre,
          apellidos: foundUser.apellidos,
          direccion: foundUser.direccion,
          ciudad: foundUser.ciudad,
          cp: foundUser.cp,
          telefono: foundUser.telefono,
          email: foundUser.email,
          password: '',
          confirmPassword: '',
        }))
        setCheckoutMode('guest')
      } else {
        setError('Email o contraseña incorrectos. Intenta con demo@user.com / 123456')
      }
      setLoading(false)
    }, 500)
  }

  // Handle register
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Validation
    if (!formData.nombre.trim()) {
      setError('El nombre es requerido')
      setLoading(false)
      return
    }
    if (!formData.apellidos.trim()) {
      setError('Los apellidos son requeridos')
      setLoading(false)
      return
    }
    if (!formData.email.trim()) {
      setError('El email es requerido')
      setLoading(false)
      return
    }
    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres')
      setLoading(false)
      return
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden')
      setLoading(false)
      return
    }

    // Simulate API delay
    setTimeout(() => {
      // Create new user (simulated, not persisted)
      const newUser = {
        email: formData.email,
        password: formData.password,
        nombre: formData.nombre,
        apellidos: formData.apellidos,
        direccion: formData.direccion || '',
        ciudad: formData.ciudad || '',
        cp: formData.cp || '',
        telefono: formData.telefono || '',
      }

      setUser(newUser)
      setFormData(prev => ({
        ...prev,
        password: '',
        confirmPassword: '',
      }))
      setCheckoutMode('guest')
      setLoading(false)
    }, 500)
  }

  // Handle final checkout
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate required fields
    if (!formData.nombre || !formData.direccion || !formData.email) {
      setError('Completa los campos requeridos')
      return
    }

    setLoading(true)
    setSubmitted(true)
    clearCart()

    // Clear localStorage after successful checkout
    localStorage.removeItem('checkoutData')

    setTimeout(() => {
      setLoading(false)
      router.push('/checkout/confirmacion')
    }, 2000)
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-6 px-4">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
            <Check className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Procesando tu pedido...</h1>
          <p className="text-muted-foreground">Serás redirigido a la confirmación en un momento.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Step indicator */}
      <div className="bg-muted border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-1.5 text-sm">
            <Link href="/carrito" className="text-muted-foreground hover:text-foreground flex items-center gap-1">
              Carrito
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-brand font-semibold">Datos y pago</span>
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-muted-foreground">Confirmación</span>
          </div>
        </div>
      </div>

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <h1 className="text-2xl font-bold text-foreground mb-8">Finaliza tu compra</h1>

          {/* Checkout Mode Selector */}
          <div className="mb-8 bg-card border border-border rounded-lg p-5">
            <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-3">¿Cómo quieres continuar?</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <label className="flex-1 cursor-pointer">
                <div className={`flex items-center gap-3 p-3 rounded border-2 transition-all ${checkoutMode === 'guest' ? 'border-brand bg-brand/5' : 'border-border hover:border-foreground/30'}`}>
                  <input
                    type="radio"
                    name="checkoutMode"
                    value="guest"
                    checked={checkoutMode === 'guest'}
                    onChange={(e) => {
                      setCheckoutMode(e.target.value as CheckoutMode)
                      setError('')
                    }}
                    className="cursor-pointer"
                  />
                  <span className={`text-sm font-semibold ${checkoutMode === 'guest' ? 'text-brand' : 'text-foreground'}`}>Comprar como invitado</span>
                </div>
              </label>
              <label className="flex-1 cursor-pointer">
                <div className={`flex items-center gap-3 p-3 rounded border-2 transition-all ${checkoutMode === 'login' ? 'border-brand bg-brand/5' : 'border-border hover:border-foreground/30'}`}>
                  <input
                    type="radio"
                    name="checkoutMode"
                    value="login"
                    checked={checkoutMode === 'login'}
                    onChange={(e) => {
                      setCheckoutMode(e.target.value as CheckoutMode)
                      setError('')
                      // Reset password field
                      setFormData(prev => ({
                        ...prev,
                        password: '',
                        confirmPassword: '',
                      }))
                    }}
                    className="cursor-pointer"
                  />
                  <span className={`text-sm font-semibold ${checkoutMode === 'login' ? 'text-brand' : 'text-foreground'}`}>Iniciar sesión</span>
                </div>
              </label>
              <label className="flex-1 cursor-pointer">
                <div className={`flex items-center gap-3 p-3 rounded border-2 transition-all ${checkoutMode === 'register' ? 'border-brand bg-brand/5' : 'border-border hover:border-foreground/30'}`}>
                  <input
                    type="radio"
                    name="checkoutMode"
                    value="register"
                    checked={checkoutMode === 'register'}
                    onChange={(e) => {
                      setCheckoutMode(e.target.value as CheckoutMode)
                      setError('')
                    }}
                    className="cursor-pointer"
                  />
                  <span className={`text-sm font-semibold ${checkoutMode === 'register' ? 'text-brand' : 'text-foreground'}`}>Crear cuenta</span>
                </div>
              </label>
            </div>
          </div>

          {/* Global error message */}
          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Conditional Authentication Forms */}
          {checkoutMode === 'login' && !user ? (
            <div className="mb-8 bg-card border border-border rounded-lg p-6 max-w-md">
              <h2 className="font-bold text-foreground mb-5 text-base">Iniciar sesión</h2>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="login-email" className="text-xs font-semibold text-foreground uppercase tracking-wide">Email</label>
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    required
                    placeholder="demo@user.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="login-password" className="text-xs font-semibold text-foreground uppercase tracking-wide">Contraseña</label>
                  <input
                    id="login-password"
                    name="password"
                    type="password"
                    required
                    placeholder="123456"
                    value={formData.password}
                    onChange={handleChange}
                    className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-brand text-brand-foreground font-bold py-3 rounded text-sm hover:bg-[#e55e00] transition-colors disabled:opacity-50"
                >
                  {loading ? 'Iniciando...' : 'Iniciar sesión'}
                </button>
              </form>

              <p className="text-xs text-muted-foreground mt-4 text-center">
                Demo: demo@user.com / 123456
              </p>
            </div>
          ) : checkoutMode === 'register' && !user ? (
            <div className="mb-8 bg-card border border-border rounded-lg p-6 max-w-md">
              <h2 className="font-bold text-foreground mb-5 text-base">Crear nueva cuenta</h2>

              <form onSubmit={handleRegister} className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="register-nombre" className="text-xs font-semibold text-foreground uppercase tracking-wide">Nombre</label>
                  <input
                    id="register-nombre"
                    name="nombre"
                    type="text"
                    required
                    placeholder="Juan"
                    value={formData.nombre}
                    onChange={handleChange}
                    className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="register-apellidos" className="text-xs font-semibold text-foreground uppercase tracking-wide">Apellidos</label>
                  <input
                    id="register-apellidos"
                    name="apellidos"
                    type="text"
                    required
                    placeholder="García López"
                    value={formData.apellidos}
                    onChange={handleChange}
                    className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="register-email" className="text-xs font-semibold text-foreground uppercase tracking-wide">Email</label>
                  <input
                    id="register-email"
                    name="email"
                    type="email"
                    required
                    placeholder="juan@empresa.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="register-password" className="text-xs font-semibold text-foreground uppercase tracking-wide">Contraseña</label>
                  <input
                    id="register-password"
                    name="password"
                    type="password"
                    required
                    placeholder="Mínimo 6 caracteres"
                    value={formData.password}
                    onChange={handleChange}
                    className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="register-confirm" className="text-xs font-semibold text-foreground uppercase tracking-wide">Confirmar contraseña</label>
                  <input
                    id="register-confirm"
                    name="confirmPassword"
                    type="password"
                    required
                    placeholder="Repite tu contraseña"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-brand text-brand-foreground font-bold py-3 rounded text-sm hover:bg-[#e55e00] transition-colors disabled:opacity-50"
                >
                  {loading ? 'Creando cuenta...' : 'Crear cuenta'}
                </button>
              </form>
            </div>
          ) : null}

          {/* Logged-in user welcome message */}
          {checkoutMode === 'guest' && user && (
            <div className="mb-8 bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
              <Check className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-green-900">¡Bienvenido de nuevo, {user.nombre}!</p>
                <p className="text-xs text-green-700 mt-1">Hemos pre-llenado tu formulario con tus datos guardados.</p>
              </div>
            </div>
          )}

          {/* Main checkout form - only show if not in login/register mode or user is already logged in */}
          {(checkoutMode === 'guest' || user) && (
            <form onSubmit={handleCheckout}>
              <div className="flex flex-col lg:flex-row gap-8">
                {/* LEFT: Form */}
                <div className="flex-1 min-w-0 space-y-6">
                  {/* Personal data */}
                  <section className="bg-card border border-border rounded-lg p-6">
                    <h2 className="font-bold text-foreground mb-5 text-base flex items-center gap-2">
                      <span className="h-6 w-6 bg-brand text-brand-foreground rounded-full flex items-center justify-center text-xs font-bold">1</span>
                      Datos personales
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="nombre" className="text-xs font-semibold text-foreground uppercase tracking-wide">Nombre</label>
                        <input
                          id="nombre"
                          name="nombre"
                          type="text"
                          required
                          placeholder="Juan"
                          value={formData.nombre}
                          onChange={handleChange}
                          className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="apellidos" className="text-xs font-semibold text-foreground uppercase tracking-wide">Apellidos</label>
                        <input
                          id="apellidos"
                          name="apellidos"
                          type="text"
                          required
                          placeholder="García López"
                          value={formData.apellidos}
                          onChange={handleChange}
                          className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5 sm:col-span-2">
                        <label htmlFor="email" className="text-xs font-semibold text-foreground uppercase tracking-wide">Email</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="juan@empresa.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5 sm:col-span-2">
                        <label htmlFor="telefono" className="text-xs font-semibold text-foreground uppercase tracking-wide">Teléfono</label>
                        <input
                          id="telefono"
                          name="telefono"
                          type="tel"
                          placeholder="+34 612 345 678"
                          value={formData.telefono}
                          onChange={handleChange}
                          className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                        />
                      </div>
                    </div>
                  </section>

                  {/* Shipping address */}
                  <section className="bg-card border border-border rounded-lg p-6">
                    <h2 className="font-bold text-foreground mb-5 text-base flex items-center gap-2">
                      <span className="h-6 w-6 bg-brand text-brand-foreground rounded-full flex items-center justify-center text-xs font-bold">2</span>
                      Dirección de entrega
                    </h2>
                    <div className="space-y-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="direccion" className="text-xs font-semibold text-foreground uppercase tracking-wide">Dirección</label>
                        <input
                          id="direccion"
                          name="direccion"
                          type="text"
                          required
                          placeholder="Calle Principal 123"
                          value={formData.direccion}
                          onChange={handleChange}
                          className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="ciudad" className="text-xs font-semibold text-foreground uppercase tracking-wide">Ciudad</label>
                          <input
                            id="ciudad"
                            name="ciudad"
                            type="text"
                            placeholder="Madrid"
                            value={formData.ciudad}
                            onChange={handleChange}
                            className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="cp" className="text-xs font-semibold text-foreground uppercase tracking-wide">Código postal</label>
                          <input
                            id="cp"
                            name="cp"
                            type="text"
                            placeholder="28001"
                            value={formData.cp}
                            onChange={handleChange}
                            className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                          />
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Payment method */}
                  <section className="bg-card border border-border rounded-lg p-6">
                    <h2 className="font-bold text-foreground mb-5 text-base flex items-center gap-2">
                      <span className="h-6 w-6 bg-brand text-brand-foreground rounded-full flex items-center justify-center text-xs font-bold">3</span>
                      Método de pago
                    </h2>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors" style={{ borderColor: paymentMethod === 'card' ? 'var(--brand)' : 'var(--border)' }}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="card"
                          checked={paymentMethod === 'card'}
                          onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                          className="cursor-pointer"
                        />
                        <CreditCard className="h-5 w-5 text-muted-foreground" />
                        <span className="text-sm font-semibold text-foreground">Tarjeta de crédito/débito</span>
                      </label>
                      <label className="flex items-center gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors" style={{ borderColor: paymentMethod === 'transfer' ? 'var(--brand)' : 'var(--border)' }}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="transfer"
                          checked={paymentMethod === 'transfer'}
                          onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                          className="cursor-pointer"
                        />
                        <Building2 className="h-5 w-5 text-muted-foreground" />
                        <span className="text-sm font-semibold text-foreground">Transferencia bancaria</span>
                      </label>
                    </div>

                    {/* Card details */}
                    {paymentMethod === 'card' && (
                      <div className="mt-6 space-y-4 pt-6 border-t border-border">
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="cardName" className="text-xs font-semibold text-foreground uppercase tracking-wide">Titular de la tarjeta</label>
                          <input
                            id="cardName"
                            name="cardName"
                            type="text"
                            placeholder="Juan García López"
                            value={formData.cardName}
                            onChange={handleChange}
                            className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="cardNumber" className="text-xs font-semibold text-foreground uppercase tracking-wide">Número de tarjeta</label>
                          <input
                            id="cardNumber"
                            name="cardNumber"
                            type="text"
                            placeholder="4532 1488 0343 6467"
                            value={formData.cardNumber}
                            onChange={handleChange}
                            className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="cardExpiry" className="text-xs font-semibold text-foreground uppercase tracking-wide">Fecha de vencimiento</label>
                            <input
                              id="cardExpiry"
                              name="cardExpiry"
                              type="text"
                              placeholder="MM/AA"
                              value={formData.cardExpiry}
                              onChange={handleChange}
                              className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="cardCvv" className="text-xs font-semibold text-foreground uppercase tracking-wide">CVV</label>
                            <input
                              id="cardCvv"
                              name="cardCvv"
                              type="text"
                              placeholder="123"
                              value={formData.cardCvv}
                              onChange={handleChange}
                              className="border border-input rounded px-3 py-2.5 text-sm text-foreground bg-background focus:outline-none focus:border-brand transition-colors"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Security badges */}
                    <div className="mt-5 border-t border-border pt-4 space-y-3">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <Lock className="h-4 w-4 text-green-600 shrink-0" />
                        <span>Pago 100% seguro</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">Métodos de pago garantizados</span>
                      </div>
                    </div>
                  </section>

                  {/* CTA */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-brand text-brand-foreground font-bold py-4 rounded text-base flex items-center justify-center gap-2 hover:bg-[#e55e00] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ShieldCheck className="h-5 w-5" />
                    {loading ? 'Procesando...' : 'Finalizar compra segura'}
                  </button>
                </div>

                {/* RIGHT: Order summary */}
                <aside className="w-full lg:w-80">
                  <div className="bg-card border border-border rounded-lg p-6 sticky top-4">
                    <h3 className="font-bold text-foreground mb-4">Resumen de pedido</h3>

                    {/* Items */}
                    <div className="space-y-3 pb-4 border-b border-border">
                      {items.map(item => (
                        <div key={item.id} className="flex justify-between items-start text-sm">
                          <div>
                            <p className="text-foreground font-semibold text-xs">{item.nombre}</p>
                            <p className="text-muted-foreground text-xs">Cantidad: {item.quantity}</p>
                          </div>
                          <p className="text-foreground font-semibold">${(item.price * item.quantity).toLocaleString('es-MX')}</p>
                        </div>
                      ))}
                    </div>

                    {/* Summary calculations */}
                    <div className="space-y-2.5 py-4 border-b border-border text-sm">
                      <div className="flex justify-between">
                        <span className="text-foreground">Subtotal</span>
                        <span className="text-foreground font-semibold">${subtotal.toLocaleString('es-MX')}</span>
                      </div>
                      {shippingCost > 0 && (
                        <div className="flex justify-between">
                          <span className="text-foreground">Envío</span>
                          <span className="text-foreground font-semibold">${shippingCost.toLocaleString('es-MX')}</span>
                        </div>
                      )}
                      {shippingCost === 0 && subtotal >= FREE_SHIPPING_THRESHOLD && (
                        <div className="flex justify-between">
                          <span className="text-green-600 text-xs font-semibold flex items-center gap-1">
                            <Truck className="h-3 w-3" />
                            Envío gratis
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Total */}
                    <div className="py-4 flex justify-between items-center">
                      <span className="text-foreground font-bold">Total</span>
                      <span className="text-2xl font-bold text-brand">${total.toLocaleString('es-MX')}</span>
                    </div>
                  </div>
                </aside>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  )
}
