import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { AlertTriangle, Box, ChevronRight, ClipboardCheck, Layers, Thermometer } from 'lucide-react'
import { approvals, batches, rooms } from '../../../api/mock'
import type { Room } from '../../../api/types'
import { useAuth } from '../../../utils/auth'
import { kg, rupiah, temp, todayLabel } from '../../../utils/format'

export default function DashboardPage() {
  const { user } = useAuth()
  const active = batches.filter((b) => b.status === 'stored' || b.status === 'at_risk')
  const totalKg = active.reduce((s, b) => s + b.weightKg, 0)
  const pending = approvals.filter((a) => a.status === 'pending')
  const risky = [...active].sort((a, b) => a.shelfLifeHours - b.shelfLifeHours).slice(0, 5)
  const alerts = rooms.filter((r) => r.status !== 'normal').length

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-5 lg:p-8">
      <header>
        <p className="text-sm capitalize text-muted">{todayLabel()}</p>
        <h1 className="text-2xl font-extrabold lg:text-3xl">Halo, {user?.name}</h1>
      </header>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <Stat icon={<Box />} label="Total stok" value={kg(totalKg)} />
        <Stat icon={<Layers />} label="Batch aktif" value={`${active.length} batch`} />
        <Stat icon={<Thermometer />} label="Ruang bermasalah" value={`${alerts} dari ${rooms.length}`} tone={alerts ? 'warn' : 'ok'} />
        <Stat icon={<ClipboardCheck />} label="Usulan menunggu" value={`${pending.length} usulan`} tone={pending.length ? 'warn' : 'ok'} />
      </section>

      <section>
        <SectionTitle title="Status ruang pendingin" to="/admin/suhu" />
        <div className="grid gap-3 sm:grid-cols-3 lg:gap-4">
          {rooms.map((r) => <RoomCard key={r.id} room={r} />)}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-5">
        <section className="lg:col-span-3">
          <SectionTitle title="5 batch paling berisiko" to="/admin/batch" />
          <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-line">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-muted">
                <tr className="border-b border-line">
                  <th className="px-4 py-3 font-semibold">Batch</th>
                  <th className="px-4 py-3 font-semibold">Jenis</th>
                  <th className="px-4 py-3 text-right font-semibold">Berat</th>
                  <th className="px-4 py-3 text-right font-semibold">Sisa umur</th>
                  <th className="px-4 py-3 font-semibold">Keyakinan</th>
                </tr>
              </thead>
              <tbody>
                {risky.map((b) => (
                  <tr key={b.id} className="border-b border-line last:border-0">
                    <td className="px-4 py-3 font-semibold">{b.id}</td>
                    <td className="px-4 py-3">{b.species}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{kg(b.weightKg)}</td>
                    <td className={`px-4 py-3 text-right font-semibold tabular-nums ${b.shelfLifeHours < 24 ? 'text-warn-700' : ''}`}>
                      {b.shelfLifeHours} jam
                    </td>
                    <td className="px-4 py-3 capitalize text-muted">{b.confidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="lg:col-span-2">
          <SectionTitle title="Usulan agen" to="/admin/persetujuan" />
          <div className="space-y-3">
            {pending.length === 0 && (
              <div className="rounded-2xl bg-white p-5 text-sm text-muted ring-1 ring-line">Tidak ada usulan yang menunggu.</div>
            )}
            {pending.map((a) => (
              <Link key={a.id} to="/admin/persetujuan" className="block rounded-2xl bg-white p-5 ring-1 ring-line transition hover:ring-brand-500">
                <div className="flex items-center gap-2 text-xs font-semibold text-warn-700">
                  <span className="size-2 rounded-full bg-warn-500" /> Menunggu persetujuan
                </div>
                <div className="mt-2 font-bold">{a.title}</div>
                <div className="text-sm text-muted">{a.batchId} · {a.buyer} · {rupiah(a.pricePerKg)}/kg</div>
                <p className="mt-2 line-clamp-2 text-sm">{a.reason}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-lg font-extrabold">{rupiah(a.impactRp)}</span>
                  <span className="flex items-center text-sm font-semibold text-brand-700">Tinjau <ChevronRight className="size-4" /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

function Stat({ icon, label, value, tone }: { icon: ReactNode; label: string; value: string; tone?: 'warn' | 'ok' }) {
  return (
    <div className={`rounded-2xl p-4 lg:p-5 ${tone === 'warn' ? 'bg-warn-50 ring-1 ring-warn-100' : 'bg-white ring-1 ring-line'}`}>
      <div className={`[&>svg]:size-5 ${tone === 'warn' ? 'text-warn-500' : 'text-brand-700'}`}>{icon}</div>
      <div className="mt-3 text-xl font-bold lg:text-2xl">{value}</div>
      <div className="text-xs text-muted lg:text-sm">{label}</div>
    </div>
  )
}

function RoomCard({ room }: { room: Room }) {
  const bad = room.status !== 'normal'
  return (
    <div className={`rounded-2xl p-5 ${bad ? 'bg-warn-50 ring-1 ring-warn-100' : 'bg-white ring-1 ring-line'}`}>
      <div className="flex items-center justify-between">
        <span className="font-semibold">{room.name}</span>
        <span className={`flex items-center gap-1.5 text-xs font-semibold ${bad ? 'text-warn-700' : 'text-brand-600'}`}>
          {bad ? <AlertTriangle className="size-3.5" /> : <span className="size-2 rounded-full bg-brand-500" />}
          {bad ? 'Suhu tinggi' : 'Normal'}
        </span>
      </div>
      <div className="mt-3 text-3xl font-extrabold tracking-tight">{temp(room.currentTemp)}</div>
      <div className="text-sm text-muted">Batas {room.targetMax} °C</div>
    </div>
  )
}

function SectionTitle({ title, to }: { title: string; to: string }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="font-bold">{title}</h2>
      <Link to={to} className="flex items-center text-sm font-semibold text-brand-700 hover:underline">
        Lihat semua <ChevronRight className="size-4" />
      </Link>
    </div>
  )
}