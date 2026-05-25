import { expect, test, type Page } from '@playwright/test'
import { cityWeatherReportFixture, forecastDayCount, hourlyTemperatureEntryCount } from './weatherReportFixture'

const cityWeatherEndpoint = 'http://localhost:3000/city-weather-reports**'
const coordinateWeatherEndpoint = 'http://localhost:3000/coordinate-weather-reports**'

async function mockSuccessfulCityWeather(page: Page) {
  await page.route(cityWeatherEndpoint, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      json: cityWeatherReportFixture,
    })
  })
}

async function countCityWeatherRequests(page: Page) {
  let requestCount = 0

  await page.route(cityWeatherEndpoint, async (route) => {
    requestCount += 1
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      json: cityWeatherReportFixture,
    })
  })

  return () => requestCount
}

async function denyBrowserGeolocation(page: Page) {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: {
        getCurrentPosition(_success: unknown, error?: (error: unknown) => void) {
          error?.({
            code: 1,
            message: 'User denied Geolocation',
            PERMISSION_DENIED: 1,
            POSITION_UNAVAILABLE: 2,
            TIMEOUT: 3,
          })
        },
      },
    })
  })
}

async function expectSearchControlsToShareHeight(page: Page) {
  const searchControl = page.getByTestId('city-search-control')
  const locationButton = page.getByRole('button', { name: 'Use location' })
  const searchBox = await searchControl.boundingBox()
  const locationBox = await locationButton.boundingBox()

  expect(searchBox).not.toBeNull()
  expect(locationBox).not.toBeNull()
  expect(Math.abs((searchBox?.height ?? 0) - (locationBox?.height ?? 0))).toBeLessThanOrEqual(1)
}

async function expectPageToAvoidHorizontalOverflow(page: Page) {
  const hasHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)

  expect(hasHorizontalOverflow).toBe(false)
}

async function searchForBerlin(page: Page) {
  await page.getByLabel('City').fill('Berlin')
  await page.getByRole('button', { name: 'Search' }).click()
  await expect(page.getByText('Berlin, Berlin, Germany', { exact: true })).toBeVisible()
}

async function expectCurrentChartForecastOrder(page: Page) {
  const isOrdered = await page.evaluate(() => {
    const sections = Array.from(document.querySelectorAll('section'))
    const current = sections.find((section) => section.textContent?.includes('Berlin, Berlin, Germany'))
    const chart = document.querySelector('#hourly-temperature-chart-heading')?.closest('section')
    const forecast = document.querySelector('#forecast-heading')?.closest('section')

    return Boolean(
      current
      && chart
      && forecast
      && current.compareDocumentPosition(chart) === Node.DOCUMENT_POSITION_FOLLOWING
      && chart.compareDocumentPosition(forecast) === Node.DOCUMENT_POSITION_FOLLOWING,
    )
  })

  expect(isOrdered).toBe(true)
}

test.describe('Weather dashboard', () => {
  test('uses an updated mocked weather response with hourly temperatures', () => {
    // Arrange / Act / Assert
    expect(cityWeatherReportFixture.hourlyTemperatures).toHaveLength(hourlyTemperatureEntryCount)
    expect(cityWeatherReportFixture.hourlyTemperatures[0]).toMatchObject({ time: '2026-05-21T00:00', hour: '00:00' })
    expect(cityWeatherReportFixture.hourlyTemperatures[hourlyTemperatureEntryCount - 1]).toMatchObject({ time: '2026-05-21T23:00', hour: '23:00' })
  })

  test('selects metric by default before a search', async ({ page }) => {
    // Arrange
    await page.goto('/')

    // Assert
    await expect(page.getByRole('radio', { name: 'Metric' })).toBeChecked()
    await expect(page.getByRole('radio', { name: 'Imperial' })).not.toBeChecked()
  })

  test('defaults to English and shows the language control before and after search', async ({ page }) => {
    // Arrange
    await mockSuccessfulCityWeather(page)
    await page.goto('/')

    // Assert
    await expect(page.getByRole('heading', { name: 'Local forecast' })).toBeVisible()
    await expect(page.getByRole('group', { name: 'Dashboard language' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByRole('button', { name: 'ES' })).toHaveAttribute('aria-pressed', 'false')

    // Act
    await searchForBerlin(page)

    // Assert
    await expect(page.getByRole('group', { name: 'Dashboard language' })).toBeVisible()
  })

  test('keeps side-by-side search controls visually aligned', async ({ page }) => {
    // Arrange
    await page.goto('/')

    // Act
    await expect(page.getByTestId('city-search-control')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Use location' })).toBeVisible()

    // Assert
    await expectSearchControlsToShareHeight(page)
  })

  test('searches for a valid city and renders current weather with seven forecast entries', async ({ page }) => {
    // Arrange
    await mockSuccessfulCityWeather(page)
    await page.goto('/')

    // Act
    await searchForBerlin(page)

    // Assert
    await expect(page.getByText('19 °C', { exact: true }).first()).toBeVisible()
    await expect(page.getByText('Feels like')).toBeVisible()
    await expect(page.getByText('11 km/h', { exact: true })).toBeVisible()
    await expect(page.getByText('0 mm', { exact: true })).toBeVisible()
    await expect(page.getByText('Humidity')).toBeVisible()
    await expect(page.getByText('Wind')).toBeVisible()
    await expect(page.getByText('Precipitation')).toBeVisible()
    await expect(page.getByRole('heading', { name: "Today's hourly forecast" })).toBeVisible()
    await expect(page.getByLabel('Temperature at 10:00: 13 °C')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Seven-day forecast' })).toBeVisible()
    const forecast = page.getByRole('region', { name: 'Seven-day forecast' })
    await expect(forecast.locator('article')).toHaveCount(forecastDayCount)
    await expect(forecast.getByText('Thu', { exact: true })).toBeVisible()
    await expect(forecast.getByText('21 °C / 12 °C', { exact: true })).toBeVisible()
    await expect(forecast.getByRole('img', { name: 'Clear sky' })).toBeVisible()
    await expect(forecast.getByRole('img', { name: 'Slight rain' })).toBeVisible()
    await expect(forecast.getByText(/2026-05-/)).toHaveCount(0)
    await expect(forecast.getByText('Rain 1.2 mm', { exact: true })).toHaveCount(0)
    await expect(forecast.getByText('Slight rain', { exact: true })).toHaveCount(0)
    await expectCurrentChartForecastOrder(page)
  })

  test('switches loaded weather and forecast values to imperial without another search', async ({ page }) => {
    // Arrange
    const getCityWeatherRequestCount = await countCityWeatherRequests(page)
    await page.goto('/')
    await searchForBerlin(page)

    // Act
    await page.getByText('Imperial', { exact: true }).click()

    // Assert
    await expect(page.getByRole('radio', { name: 'Imperial' })).toBeChecked()
    await expect(page.getByText('67 °F', { exact: true })).toBeVisible()
    await expect(page.getByText('66 °F', { exact: true })).toBeVisible()
    await expect(page.getByLabel('Temperature at 10:00: 55 °F')).toBeVisible()
    await expect(page.getByText('7 mph', { exact: true })).toBeVisible()
    await expect(page.getByText('70 °F / 54 °F', { exact: true })).toBeVisible()
    await expect(page.getByText('Rain 0.05 in', { exact: true })).toHaveCount(0)
    await expect(page.getByText('11 km/h', { exact: true })).toHaveCount(0)
    expect(getCityWeatherRequestCount()).toBe(1)
  })

  test('switches loaded dashboard copy to Spanish without another weather request', async ({ page }) => {
    // Arrange
    const getCityWeatherRequestCount = await countCityWeatherRequests(page)
    await page.goto('/')
    await searchForBerlin(page)

    // Act
    await page.getByRole('button', { name: 'ES' }).click()

    // Assert
    await expect(page.getByRole('heading', { name: 'Pronostico local' })).toBeVisible()
    await expect(page.getByLabel('Ciudad')).toHaveValue('Berlin')
    await expect(page.getByText('Sensacion termica')).toBeVisible()
    await expect(page.getByText('Humedad')).toBeVisible()
    await expect(page.getByText('Viento')).toBeVisible()
    await expect(page.getByText('Precipitacion')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Pronostico por hora de hoy' })).toBeVisible()
    await expect(page.getByLabel('Temperatura a las 10:00: 13 °C')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Pronostico de siete dias' })).toBeVisible()
    const forecast = page.getByRole('region', { name: 'Pronostico de siete dias' })
    await expect(forecast.locator('article')).toHaveCount(forecastDayCount)
    await expect(forecast.getByRole('img', { name: 'Slight rain' })).toBeVisible()
    await expect(forecast.getByText('Lluvia 1.2 mm', { exact: true })).toHaveCount(0)
    await expect(forecast.getByText('Slight rain', { exact: true })).toHaveCount(0)
    await expect(page.getByText('Berlin, Berlin, Germany', { exact: true })).toBeVisible()
    await expect(page.getByText('Partly cloudy').first()).toBeVisible()
    expect(getCityWeatherRequestCount()).toBe(1)
  })

  test('resets unit selection to metric after page refresh', async ({ page }) => {
    // Arrange
    await mockSuccessfulCityWeather(page)
    await page.goto('/')
    await page.getByText('Imperial', { exact: true }).click()
    await expect(page.getByRole('radio', { name: 'Imperial' })).toBeChecked()

    // Act
    await page.reload()

    // Assert
    await expect(page.getByRole('radio', { name: 'Metric' })).toBeChecked()
    await expect(page.getByText('Find a forecast')).toBeVisible()
  })

  test('resets language selection to English after page refresh', async ({ page }) => {
    // Arrange
    await page.goto('/')
    await page.getByRole('button', { name: 'ES' }).click()
    await expect(page.getByRole('heading', { name: 'Pronostico local' })).toBeVisible()

    // Act
    await page.reload()

    // Assert
    await expect(page.getByRole('heading', { name: 'Local forecast' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true')
  })

  test('operates the unit system radio group with the keyboard', async ({ page }) => {
    // Arrange
    await page.goto('/')

    // Act
    await page.getByRole('radio', { name: 'Metric' }).focus()
    await page.keyboard.press('ArrowRight')

    // Assert
    await expect(page.getByRole('radio', { name: 'Imperial' })).toBeChecked()
  })

  test('operates the language control with the keyboard', async ({ page }) => {
    // Arrange
    await page.goto('/')

    // Act
    await page.getByRole('button', { name: 'ES' }).focus()
    await page.keyboard.press('Enter')

    // Assert
    await expect(page.getByRole('heading', { name: 'Pronostico local' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'ES' })).toHaveAttribute('aria-pressed', 'true')
  })

  test('keeps Spanish mobile and desktop layouts within the viewport', async ({ page }) => {
    // Arrange
    await mockSuccessfulCityWeather(page)

    // Act
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page.getByRole('button', { name: 'ES' }).click()
    await page.getByLabel('Ciudad').fill('Berlin')
    await page.getByRole('button', { name: 'Buscar' }).click()

    // Assert
    await expect(page.getByRole('heading', { name: 'Pronostico por hora de hoy' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Pronostico de siete dias' })).toBeVisible()
    await expectPageToAvoidHorizontalOverflow(page)

    // Act
    await page.setViewportSize({ width: 1280, height: 900 })

    // Assert
    await expectPageToAvoidHorizontalOverflow(page)
  })

  test('shows empty city validation without making a weather search request', async ({ page }) => {
    // Arrange
    const getCityWeatherRequestCount = await countCityWeatherRequests(page)
    await page.goto('/')

    // Act
    await page.getByRole('button', { name: 'Search' }).click()

    // Assert
    await expect(page.getByRole('alert')).toHaveText('Enter a city to get the weather.')
    expect(getCityWeatherRequestCount()).toBe(0)
  })

  test('recovers from geolocation denial and keeps manual city search available', async ({ page }) => {
    // Arrange
    await denyBrowserGeolocation(page)
    await mockSuccessfulCityWeather(page)
    await page.route(coordinateWeatherEndpoint, async (route) => {
      await route.abort()
    })
    await page.goto('/')

    // Act
    await page.getByRole('button', { name: 'Use location' }).click()

    // Assert
    await expect(page.getByRole('alert')).toContainText('Location access was not granted. City search is still available.')

    // Act
    await page.getByLabel('City').fill('Berlin')
    await page.getByRole('button', { name: 'Search' }).click()

    // Assert
    await expect(page.getByText('Berlin, Berlin, Germany', { exact: true })).toBeVisible()
    await expect(page.locator('section[aria-labelledby="forecast-heading"] article')).toHaveCount(forecastDayCount)
  })
})
