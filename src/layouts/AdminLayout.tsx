import { NavLink, Outlet, useNavigate } from 'react-router'
import {
  Bot, Box, ClipboardCheck, FileText, LayoutDashboard, LogOut, ScrollText, Thermometer,
} from 'lucide-react'
import { approvals } from '../api/mock'
import { useAuth } from '../utils/auth'

const menu = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/persetujuan', label: 'Persetujuan', icon: ClipboardCheck, badge: true },
  { to: '/admin/batch', label: 'Stok & Batch', icon: Box },
  { to: '/admin/suhu', label: 'Monitoring Suhu', icon: Thermometer },
  { to: '/admin/log', label: 'Log Aktivitas', icon: ScrollText },
  { to: '/admin/chat', label: 'Chat Agen', icon: Bot },
  { to: '/admin/laporan', label: 'Laporan', icon: FileText },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const pending = approvals.filter((a) => a.status === 'pending').length

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
      isActive ? 'bg-brand-700 text-white' : 'text-muted hover:bg-brand-50 hover:text-ink'
    }`

  return (
    <div className="flex min-h-full flex-col bg-[#f2f6f5] lg:flex-row">
      {/* Sidebar (komputer) / bar atas (HP) */}
      <aside className="sticky top-0 z-20 border-b border-line bg-white lg:h-screen lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-5 py-4 lg:py-6">
          <div>
            <div className="text-lg font-extrabold text-brand-700">SegarLaut</div>
            <div className="text-xs text-muted">Dashboard pengelola</div>
          </div>
          <button onClick={handleLogout} className="rounded-lg p-2 text-muted hover:bg-brand-50 lg:hidden" aria-label="Keluar">
            <LogOut className="size-5" />
          </button>
        </div>

        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible">
          {menu.map(({ to, label, icon: Icon, badge }) => (
            <NavLink key={to} to={to} className={linkClass}>
              <Icon className="size-[18px]" strokeWidth={1.8} />
              {label}
              {badge && pending > 0 && (
                <span className="ml-auto rounded-full bg-warn-500 px-2 text-xs font-bold text-white">{pending}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 hidden w-full border-t border-line p-4 lg:block">
          <div className="text-sm font-semibold">{user?.name}</div>
          <div className="mb-3 text-xs text-muted">Pengelola</div>
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-muted hover:text-ink">
            <LogOut className="size-4" /> Keluar
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  )
}