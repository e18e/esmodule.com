import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'esmodule-com-app',
		compatibilityDate: '2026-04-19',
		compatibilityFlags: ['nodejs_compat'],
		workersDev: true,
		previewUrls: true,
		observability: {
			enabled: false
		},
		env: {
			ASSETS: bindings.assets()
		}
	}
});
