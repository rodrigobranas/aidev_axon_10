import { CloudSun } from 'lucide-react'
import type { Language } from '@/types/weather'
import { LanguageToggle } from './LanguageToggle'

interface WeatherHeaderCopy {
  eyebrow: string
  title: string
  subtitle: string
  languageLabel: string
  languageEnglish: string
  languageSpanish: string
  currentLanguageText: string
}

interface WeatherHeaderProps {
  copy: WeatherHeaderCopy
  language: Language
  onLanguageChange(language: Language): void
}

export function WeatherHeader({ copy, language, onLanguageChange }: WeatherHeaderProps) {
  return (
    <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex size-11 items-center justify-center rounded-full bg-[#1ed760] text-black">
          <CloudSun className="size-6" aria-hidden="true" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[1.6px] text-[#1ed760]">{copy.eyebrow}</p>
          <h1 className="text-2xl font-bold text-white">{copy.title}</h1>
        </div>
      </div>
      <div className="flex max-w-sm flex-col gap-3 sm:items-end">
        <LanguageToggle
          language={language}
          label={copy.languageLabel}
          englishLabel={copy.languageEnglish}
          spanishLabel={copy.languageSpanish}
          currentLanguageText={copy.currentLanguageText}
          onLanguageChange={onLanguageChange}
        />
        <p className="text-sm leading-5 text-[#b3b3b3] sm:text-right">{copy.subtitle}</p>
      </div>
    </header>
  )
}
