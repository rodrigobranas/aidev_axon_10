import { LoaderCircle, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { GeolocationStatus } from '@/types/weather'

interface GeolocationButtonProps {
  status: GeolocationStatus
  disabled: boolean
  actionLabel: string
  locatingLabel: string
  onRequest(): void
}

export function GeolocationButton({ status, disabled, actionLabel, locatingLabel, onRequest }: GeolocationButtonProps) {
  const isLocating = status === 'locating'

  return (
    <Button
      type="button"
      variant="secondary"
      disabled={disabled}
      onClick={onRequest}
      className="h-12 rounded-full bg-[#1f1f1f] px-4 py-0 text-xs font-bold uppercase tracking-[1.4px] text-white shadow-[rgba(0,0,0,0.3)_0px_8px_8px] hover:bg-[#252525]"
    >
      {isLocating ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <MapPin aria-hidden="true" />}
      {isLocating ? locatingLabel : actionLabel}
    </Button>
  )
}
