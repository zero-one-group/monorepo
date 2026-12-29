import react from '@vitejs/plugin-react'
import { isCI } from 'std-env'
import { defineConfig } from 'vitest/config'

export default defineConfig({
    plugins: [react()],
    resolve: { tsconfigPaths: true },
    test: {
        environment: 'happy-dom',
        exclude: ['node_modules', 'tests-e2e'],
        reporters: [
            ['html', { outputDir: './tests-results' }],
            isCI ? 'github-actions' : 'default',
        ],
        include: ['./tests/**/*.{test,spec}.{ts,tsx}'],
        setupFiles: ['./tests/setup-client.ts'],
        outputFile: {
            json: './tests-results/vitest-results.json',
        },
        coverage: {
            provider: 'v8',
            reporter: ['html-spa', 'text-summary'],
            reportsDirectory: './tests-results/coverage',
            cleanOnRerun: true,
            clean: true,
        },
        globals: true,
    },
})
