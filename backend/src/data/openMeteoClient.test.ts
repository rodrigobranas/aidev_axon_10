import { afterEach, describe, expect, it, vi } from 'vitest';
import { createOpenMeteoClient } from './openMeteoClient';

describe('createOpenMeteoClient', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('requests hourly temperature data with forecast reports', async () => {
    // Arrange
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue({ latitude: 52.52, longitude: 13.41 }),
    });
    vi.stubGlobal('fetch', fetchMock);
    const client = createOpenMeteoClient();

    // Act
    await client.getForecast({ latitude: 52.52, longitude: 13.41 });

    // Assert
    const requestedUrl = new URL(fetchMock.mock.calls[0][0].toString());
    expect(requestedUrl.searchParams.get('hourly')).toBe('temperature_2m');
    expect(requestedUrl.searchParams.get('timezone')).toBe('auto');
  });
});
