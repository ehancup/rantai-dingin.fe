import { Construction } from 'lucide-react'
import PageHeader from '../../components/PageHeader'

export default function Placeholder({ title, back = true }: { title: string; back?: boolean }) {
  return (
    <>
      <PageHeader title={title} back={back} />
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 py-24 text-center text-muted">
        <Construction className="size-10" strokeWidth={1.5} />
        <p>Halaman <b className="text-ink">{title}</b> segera hadir.</p>
      </div>
    </>
  )
}