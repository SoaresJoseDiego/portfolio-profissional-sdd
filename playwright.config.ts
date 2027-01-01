import { defineConfig } from '@playwright/test'

const endereco = 'http://localhost:4173'

// Testa os arquivos de `out`, os mesmos que serão publicados. Rode depois do build.
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: endereco, channel: 'chrome' },
  webServer: { command: 'npx serve out --listen 4173', url: endereco },
})
