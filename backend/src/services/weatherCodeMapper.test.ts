import { describe, expect, it } from 'vitest';
import { getWeatherCodeLabel } from './weatherCodeMapper';

describe('getWeatherCodeLabel', () => {
  it('returns a known weather code label', () => {
    // Arrange & Act
    const label = getWeatherCodeLabel(61);

    // Assert
    expect(label).toBe('Slight rain');
  });

  it('returns an unknown label for missing or unmapped codes', () => {
    // Arrange & Act
    const unknownCodeLabel = getWeatherCodeLabel(777);
    const missingCodeLabel = getWeatherCodeLabel();

    // Assert
    expect(unknownCodeLabel).toBe('Unknown conditions');
    expect(missingCodeLabel).toBe('Unknown conditions');
  });
});
