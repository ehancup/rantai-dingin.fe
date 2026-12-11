import { useNavigate } from 'react-router'
import Button from '../../components/Button'
import { homeFor, useAuth, type Role } from '../../utils/auth'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  // TODO: ganti dengan Firebase Auth. Peran diambil dari custom claim `role`.
  const masuk = (role: Role) => {
    login(role)
    navigate(homeFor(role))
  }

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-gradient-to-b from-[#3d7f86] via-[#1d4f57] to-[#0c2a30] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(255,255,255,.35),transparent_55%)]" />
      <div className="pointer-events-none absolute -top-10 left-1/2 h-[70%] w-[140%] -translate-x-1/2 bg-[repeating-linear-gradient(100deg,rgba(255,255,255,.06)_0_14px,transparent_14px_46px)] [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="relative mt-24 flex flex-col items-center px-8 text-center">
        <Logo />
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">SegarLaut</h1>
        <p className="mt-1 text-white/80">Asisten rantai dingin</p>
      </div>

      <div className="relative mt-auto space-y-3 px-6 pb-10">
        <p className="mb-2 text-center text-sm text-white/70">Mode demo: pilih peran untuk masuk.</p>
        <Button variant="light" full onClick={() => masuk('manager')}>Masuk sebagai Pengelola</Button>
        <Button full className="!bg-white/10 ring-1 ring-white/30 hover:!bg-white/20" onClick={() => masuk('staff')}>
          Masuk sebagai Staf
        </Button>
      </div>
    </div>
  )
}

function Logo() {
  return (
    <svg viewBox="0 0 64 32" className="w-16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 22c10-2 18-8 26-16 4 6 10 10 18 12l12-10-4 16" />
    </svg>
  )
}