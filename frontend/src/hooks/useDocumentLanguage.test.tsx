import { render, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import type { Language } from '@/types/weather'
import { useDocumentLanguage } from './useDocumentLanguage'

function DocumentLanguageHarness({ language }: { language: Language }) {
  useDocumentLanguage(language)

  return <div>Dashboard</div>
}

describe('useDocumentLanguage', () => {
  afterEach(() => {
    document.documentElement.lang = 'en'
  })

  it('updates the document language from React state', async () => {
    // Arrange
    const { rerender } = render(<DocumentLanguageHarness language="en" />)

    // Act
    rerender(<DocumentLanguageHarness language="es" />)

    // Assert
    await waitFor(() => expect(document.documentElement.lang).toBe('es'))
  })

  it('resets to English on a fresh default render', async () => {
    // Arrange
    document.documentElement.lang = 'es'

    // Act
    render(<DocumentLanguageHarness language="en" />)

    // Assert
    await waitFor(() => expect(document.documentElement.lang).toBe('en'))
  })
})
