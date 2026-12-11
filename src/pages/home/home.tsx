import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { AlertTriangle, Box, Layers, ChevronRight, Plus } from 'lucide-react'
import HarborScene from '../../components/HarborScene'
import { batches, rooms } from '../../api/mock'
import { useAuth } from '../../utils/auth'
import { kg, temp, todayLabel } from '../../utils/format'

export default function HomePage() {
  const { user } = useAuth()
  const alertRoom = rooms.find((r) => r.status !== 'normal')
  const activeBatches = batches.filter((b) => b.status === 'stored' || b.status === 'at_risk')
  const totalKg = activeBatches.reduce((sum, b) => sum + b.weightKg, 0)

  return (
    <div className="space-y-4 px-5 pb-6 pt-8">
      <header>
        <h1 className="text-[28px] font-extrabold leading-tight">
          Halo,<br />{user?.name}
        </h1>
        <p className="mt-1 text-sm capitalize text-muted">{todayLabel()}</p>
      </header>

      <HarborScene className="h-36 w-full rounded-3xl" />

      {alertRoom ? (
        <Link to="/app/suhu" className="block rounded-3xl bg-warn-50 p-4 ring-1 ring-warn-100 transition hover:ring-warn-500/40">
          <div className="flex items-center gap-2 text-sm font-semibold text-warn-700">
            <AlertTriangle className="size-4 text-warn-500" />
            {alertRoom.name} perlu perhatian
            <ChevronRight className="ml-auto size-4" />
          </div>
          <div className="mt-2 flex items-end gap-4">
            <span className="text-4xl font-extrabold tracking-tight">{temp(alertRoom.currentTemp)}</span>
            <span className="mb-1 border-l border-warn-500/30 pl-4 text-sm text-warn-700">Batas {alertRoom.targetMax} °C</span>
          </div>
        </Link>
      ) : (
        <div className="rounded-3xl bg-brand-50 p-4 text-sm font-semibold text-brand-700">Semua ruang dalam suhu aman.</div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <Stat icon={<Box className="size-5" />} value={kg(totalKg)} label="Total stok" />
        <Stat icon={<Layers className="size-5" />} value={`${activeBatches.length} batch`} label="Batch aktif" />
      </div>

      <Link to="/app/batch" className="flex items-center justify-center gap-2 rounded-2xl bg-brand-700 py-3.5 font-semibold text-white">
        <Plus className="size-5" /> Tambah batch
      </Link>
    </div>
  )
}

function Stat({ icon, value, label }: { icon: ReactNode; value: string; label: string }) {
  return (
    <div className="rounded-3xl bg-brand-50 p-4">
      <div className="text-brand-700">{icon}</div>
      <div className="mt-3 text-xl font-bold">{value}</div>
      <div className="text-xs text-muted">{label}</div>
    </div>
  )
}