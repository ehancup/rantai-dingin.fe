// Auth sementara (demo). Nanti diganti Firebase Auth + custom claim `role`.
import { createContext, useContext, useState, type ReactNode } from 'react'
import { Navigate } from 'react-router'
import { demoUsers } from '../api/mock'

export type Role = 'manager' | 'staff'
export interface User { name: string; role: Role }

interface AuthValue {
  user: User | null
  login: (role: Role) => void
  logout: () => void
}

const AuthContext = createContext<AuthValue | null>(null)
const KEY = 'segarlaut-demo-role'

function readRole(): Role | null {
  try {
    const r = localStorage.getItem(KEY)
    return r === 'manager' || r === 'staff' ? r : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role | null>(readRole)

  const login = (r: Role) => {
    setRole(r)
    try { localStorage.setItem(KEY, r) } catch { /* abaikan */ }
  }
  const logout = () => {
    setRole(null)
    try { localStorage.removeItem(KEY) } catch { /* abaikan */ }
  }

  const user = role ? demoUsers[role] : null
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth harus dipakai di dalam <AuthProvider>')
  return ctx
}

/** Halaman awal tiap peran setelah login. */
export const homeFor = (role: Role) => (role === 'manager' ? '/admin/dashboard' : '/app/beranda')

/** Guard: hanya peran tertentu yang boleh masuk. */
export function RequireRole({ role, children }: { role: Role; children: ReactNode }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to={homeFor(user.role)} replace />
  return <>{children}</>
}