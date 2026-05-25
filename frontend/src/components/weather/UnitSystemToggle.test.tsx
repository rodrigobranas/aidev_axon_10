import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { UnitSystemToggle } from './UnitSystemToggle'

const defaultProps = {
  label: 'Unit system',
  metricLabel: 'Metric',
  imperialLabel: 'Imperial',
}

describe('UnitSystemToggle', () => {
  it('exposes an accessible radio group with the selected metric state', () => {
    // Arrange
    const onChange = vi.fn()

    // Act
    render(<UnitSystemToggle {...defaultProps} value="metric" onChange={onChange} />)

    // Assert
    expect(screen.getByRole('group', { name: 'Unit system' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Metric' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'Imperial' })).not.toBeChecked()
    expect(screen.getByText('Metric').closest('span')).toHaveTextContent('Metric')
  })

  it('calls onChange when the imperial option is selected', async () => {
    // Arrange
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<UnitSystemToggle {...defaultProps} value="metric" onChange={onChange} />)

    // Act
    await user.click(screen.getByRole('radio', { name: 'Imperial' }))

    // Assert
    expect(onChange).toHaveBeenCalledWith({ unitSystem: 'imperial' })
  })

  it('supports keyboard radio navigation', async () => {
    // Arrange
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<UnitSystemToggle {...defaultProps} value="metric" onChange={onChange} />)

    // Act
    await user.tab()
    await user.keyboard('[ArrowRight]')

    // Assert
    expect(onChange).toHaveBeenCalledWith({ unitSystem: 'imperial' })
  })
})
