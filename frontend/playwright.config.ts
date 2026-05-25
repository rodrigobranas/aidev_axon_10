import { defineConfig, devices } from '@playwright/test'

const isContinuousIntegration = Boolean(process.env.CI)
const frontendBaseUrl = 'http://127.0.0.1:5173'

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: isContinuousIntegration,
  retries: isContinuousIntegration ? 2 : 0,
  workers: isContinuousIntegration ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: frontendBaseUrl,
    colorScheme: 'dark',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'VITE_API_BASE_URL=http://localhost:3000 npm run dev -- --host 127.0.0.1 --port 5173',
    url: frontendBaseUrl,
    reuseExistingServer: !isContinuousIntegration,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
})
