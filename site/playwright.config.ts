import { defineConfig } from '@playwright/test';

const origin = 'http://127.0.0.1:4173';

export default defineConfig({
	testMatch: '**/*.e2e.{ts,js}',
	use: { baseURL: origin },
	webServer: {
		command: 'pnpm run build && bash ../deploy/preview',
		url: origin,
		reuseExistingServer: false
	}
});
