import { LoaderCircle } from 'lucide-react'

interface LoadingWeatherStateProps {
  title: string
  statusText: string
}

export function LoadingWeatherState({ title, statusText }: LoadingWeatherStateProps) {
  return (
    <section className="flex min-h-[360px] flex-col items-center justify-center gap-4 rounded-[8px] bg-[#121212] px-6 text-center">
      <LoaderCircle className="size-10 animate-spin text-[#1ed760]" aria-hidden="true" />
      <div>
        <h2 className="text-lg font-bold text-white">{title}</h2>
        <p className="mt-2 text-sm text-[#b3b3b3]">{statusText}</p>
      </div>
    </section>
  )
}
