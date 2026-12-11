import { NavLink } from 'react-router'
import { Box, Home, Thermometer, User } from 'lucide-react'

const items = [
  { to: '/app/beranda', label: 'Beranda', icon: Home },
  { to: '/app/batch', label: 'Stok', icon: Box },
  { to: '/app/suhu', label: 'Suhu', icon: Thermometer },
  { to: '/app/profil', label: 'Profil', icon: User },
]

export default function BottomNav() {
  return (
    <nav className="sticky bottom-0 z-10 border-t border-line bg-white/90 backdrop-blur pb-[env(safe-area-inset-bottom)]">
      <ul className="grid grid-cols-4">
        {items.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
                  isActive ? 'text-brand-700' : 'text-muted hover:text-ink'
                }`
              }
            >
              <Icon className="size-5" strokeWidth={1.8} />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}