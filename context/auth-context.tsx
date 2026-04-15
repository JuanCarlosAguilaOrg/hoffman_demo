'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

export interface User {
  isLogged: boolean
  nombre: string
  apellidos: string
  direccion: string
  ciudad: string
  cp: string
  telefono: string
  email: string
}

interface AuthContextValue {
  user: User | null
  login: (email: string, password: string) => boolean
  register: (userData: Omit<User, 'isLogged'>) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

// Demo user credentials
const DEMO_EMAIL = 'demo@user.com'
const DEMO_PASSWORD = '123456'

// Demo user data
const DEMO_USER_DATA = {
  nombre: 'Juan',
  apellidos: 'Pérez',
  direccion: 'Calle Demo 123',
  ciudad: 'CDMX',
  cp: '01000',
  telefono: '5512345678',
  email: DEMO_EMAIL,
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = (email: string, password: string): boolean => {
    // Simulate login with demo credentials
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      setUser({
        isLogged: true,
        ...DEMO_USER_DATA,
      })
      return true
    }
    return false
  }

  const register = (userData: Omit<User, 'isLogged'>) => {
    // Store new user
    setUser({
      isLogged: true,
      ...userData,
    })
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
