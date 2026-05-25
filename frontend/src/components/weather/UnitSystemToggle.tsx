import { Check } from 'lucide-react'
import type { UnitSystem } from '@/types/UnitSystem'

interface UnitSystemToggleProps {
  value: UnitSystem
  label: string
  metricLabel: string
  imperialLabel: string
  onChange(input: { unitSystem: UnitSystem }): void
}

const unitSystemOptions: UnitSystem[] = ['metric', 'imperial']

export function UnitSystemToggle({ value, label, metricLabel, imperialLabel, onChange }: UnitSystemToggleProps) {
  const unitSystemLabels = { metric: metricLabel, imperial: imperialLabel }

  return (
    <fieldset className="w-full min-w-fit lg:w-auto" aria-label={label}>
      <legend className="sr-only">{label}</legend>
      <div className="flex h-12 rounded-full bg-[#1f1f1f] p-1 shadow-[rgb(18,18,18)_0px_1px_0px,rgb(124,124,124)_0px_0px_0px_1px_inset]">
        {unitSystemOptions.map((unitSystem) => {
          const isSelected = unitSystem === value
          const selectedClasses = isSelected ? 'bg-[#1ed760] text-black' : 'text-[#b3b3b3] hover:text-white'

          return (
            <label key={unitSystem} className="relative flex-1 lg:flex-none">
              <input
                type="radio"
                name="unit-system"
                value={unitSystem}
                checked={isSelected}
                onChange={() => onChange({ unitSystem })}
                className="peer sr-only"
              />
              <span
                className={`flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-xs font-bold uppercase tracking-[1.4px] transition ${selectedClasses} peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white`}
              >
                {isSelected ? <Check className="size-3.5" aria-hidden="true" /> : null}
                {unitSystemLabels[unitSystem]}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
