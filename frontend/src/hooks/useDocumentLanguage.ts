import { useEffect } from 'react'
import type { Language } from '@/types/weather'

export function useDocumentLanguage(language: Language) {
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])
}
