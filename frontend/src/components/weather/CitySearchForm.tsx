import { Search } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface CitySearchFormProps {
  city: string
  label: string
  placeholder: string
  actionLabel: string
  errorMessage?: string
  isLoading: boolean
  onCityChange(city: string): void
  onSubmit(): void
}

export function CitySearchForm({ city, label, placeholder, actionLabel, errorMessage, isLoading, onCityChange, onSubmit }: CitySearchFormProps) {
  return (
    <form
      className="flex w-full flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <label className="sr-only" htmlFor="city-search">
        {label}
      </label>
      <div
        data-testid="city-search-control"
        className="flex h-12 items-center rounded-full bg-[#1f1f1f] p-1 shadow-[rgb(18,18,18)_0px_1px_0px,rgb(124,124,124)_0px_0px_0px_1px_inset] focus-within:shadow-[rgb(18,18,18)_0px_1px_0px,#1ed760_0px_0px_0px_2px_inset]"
      >
        <div className="flex h-10 min-w-0 flex-1 items-center gap-3 px-4">
          <Search className="size-5 shrink-0 text-[#b3b3b3]" aria-hidden="true" />
          <input
            id="city-search"
            name="city"
            value={city}
            onChange={(event) => onCityChange(event.target.value)}
            placeholder={placeholder}
            aria-describedby={errorMessage ? 'city-search-error' : undefined}
            aria-invalid={Boolean(errorMessage)}
            className="h-10 min-w-0 flex-1 bg-transparent text-sm font-semibold text-white outline-none placeholder:text-[#7c7c7c]"
          />
        </div>
        <Button type="submit" disabled={isLoading} className="h-10 rounded-full bg-[#1ed760] px-5 py-0 text-xs font-bold uppercase tracking-[1.6px] text-black hover:bg-[#1fdf64]">
          {actionLabel}
        </Button>
      </div>
      {errorMessage ? (
        <p id="city-search-error" className="px-4 text-sm font-semibold text-[#f3727f]" role="alert">
          {errorMessage}
        </p>
      ) : null}
    </form>
  )
}
