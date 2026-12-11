import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { ChevronLeft } from 'lucide-react'

type Props = { title: string; back?: boolean; right?: ReactNode }

export default function PageHeader({ title, back = true, right }: Props) {
  const navigate = useNavigate()
  return (
    <header className="sticky top-0 z-10 grid grid-cols-[40px_1fr_40px] items-center bg-[#f2f6f5]/85 px-4 py-3 backdrop-blur">
      {back ? (
        <button onClick={() => navigate(-1)} className="grid size-10 place-items-center rounded-full hover:bg-white" aria-label="Kembali">
          <ChevronLeft className="size-5" />
        </button>
      ) : <span />}
      <h1 className="text-center text-[17px] font-bold">{title}</h1>
      <div className="flex justify-end">{right}</div>
    </header>
  )
}