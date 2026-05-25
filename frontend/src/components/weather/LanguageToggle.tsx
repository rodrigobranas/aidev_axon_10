import { Check } from 'lucide-react'
import type { Language } from '@/types/weather'

interface LanguageToggleProps {
  language: Language
  label: string
  englishLabel: string
  spanishLabel: string
  currentLanguageText: string
  onLanguageChange(language: Language): void
}

const languageOptions: Array<{ language: Language; labelKey: 'englishLabel' | 'spanishLabel' }> = [
  { language: 'en', labelKey: 'englishLabel' },
  { language: 'es', labelKey: 'spanishLabel' },
]

export function LanguageToggle({ language, label, englishLabel, spanishLabel, currentLanguageText, onLanguageChange }: LanguageToggleProps) {
  const optionLabels = { englishLabel, spanishLabel }

  return (
    <div className="flex flex-col items-start gap-1 sm:items-end">
      <div className="flex h-10 rounded-full bg-[#1f1f1f] p-1 shadow-[rgb(18,18,18)_0px_1px_0px,rgb(124,124,124)_0px_0px_0px_1px_inset]" role="group" aria-label={label}>
        {languageOptions.map((option) => {
          const isSelected = option.language === language
          const selectedClasses = isSelected ? 'bg-[#1ed760] text-black' : 'text-[#b3b3b3] hover:text-white'

          return (
            <button
              key={option.language}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onLanguageChange(option.language)}
              className={`inline-flex h-8 min-w-12 items-center justify-center gap-1 rounded-full px-3 text-xs font-bold uppercase tracking-[1.4px] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${selectedClasses}`}
            >
              {isSelected ? <Check className="size-3.5" aria-hidden="true" /> : null}
              {optionLabels[option.labelKey]}
            </button>
          )
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {currentLanguageText}
      </p>
    </div>
  )
}
