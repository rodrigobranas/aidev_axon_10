import { AlertCircle } from 'lucide-react'
import type { DashboardError } from '@/types/weather'

interface ErrorWeatherStateProps {
  error: DashboardError
  title: string
}

export function ErrorWeatherState({ error, title }: ErrorWeatherStateProps) {
  return (
    <section className="rounded-[8px] bg-[#25191b] p-4 shadow-[rgba(0,0,0,0.3)_0px_8px_8px]" role="alert">
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 size-5 shrink-0 text-[#f3727f]" aria-hidden="true" />
        <div>
          <h2 className="text-sm font-bold text-white">{title}</h2>
          <p className="mt-1 text-sm leading-5 text-[#f4b8bf]">{error.message}</p>
        </div>
      </div>
    </section>
  )
}
