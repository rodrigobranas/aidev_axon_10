import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { LanguageToggle } from './LanguageToggle'

const defaultProps = {
  label: 'Dashboard language',
  englishLabel: 'EN',
  spanishLabel: 'ES',
  currentLanguageText: 'Current language: English',
}

describe('LanguageToggle', () => {
  it('exposes the language group and selected English state', () => {
    // Arrange
    const onLanguageChange = vi.fn()

    // Act
    render(<LanguageToggle {...defaultProps} language="en" onLanguageChange={onLanguageChange} />)

    // Assert
    expect(screen.getByRole('group', { name: 'Dashboard language' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'ES' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('Current language: English')).toBeInTheDocument()
  })

  it('calls onLanguageChange when Spanish is selected', async () => {
    // Arrange
    const user = userEvent.setup()
    const onLanguageChange = vi.fn()
    render(<LanguageToggle {...defaultProps} language="en" onLanguageChange={onLanguageChange} />)

    // Act
    await user.click(screen.getByRole('button', { name: 'ES' }))

    // Assert
    expect(onLanguageChange).toHaveBeenCalledWith('es')
  })

  it('supports keyboard operation', async () => {
    // Arrange
    const user = userEvent.setup()
    const onLanguageChange = vi.fn()
    render(<LanguageToggle {...defaultProps} language="en" onLanguageChange={onLanguageChange} />)

    // Act
    await user.tab()
    await user.tab()
    await user.keyboard('[Enter]')

    // Assert
    expect(onLanguageChange).toHaveBeenCalledWith('es')
  })
})
