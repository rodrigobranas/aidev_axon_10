import { Search } from 'lucide-react'

interface EmptyWeatherStateProps {
  title: string
  description: string
}

export function EmptyWeatherState({ title, description }: EmptyWeatherStateProps) {
  return (
    <section className="flex min-h-[360px] flex-col items-center justify-center gap-4 rounded-[8px] bg-[#121212] px-6 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-[#1f1f1f] text-[#1ed760]">
        <Search className="size-7" aria-hidden="true" />
      </div>
      <div className="max-w-md">
        <h2 className="text-xl font-bold text-white">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-[#b3b3b3]">{description}</p>
      </div>
    </section>
  )
}
