// Shared Playwright config for all HW02 areas (created in session 2026-12-03_functional-pipeline).
// BUILD (build6 | prototype) and AREA are set by tests/test-scripts/run.js.
// Result files are per build and per area so one area never overwrites another (R-04).
import { defineConfig, devices } from '@playwright/test';

const build = process.env.BUILD ?? 'unset';
const area = process.env.AREA ?? 'all';
const evidenceDir = `tests/test-runs/${build}/evidence`;

export default defineConfig({
  testDir: 'tests/test-scripts',
  testMatch: '**/*.spec.ts',
  // One browser, one worker: small, sequential runs only (CLAUDE.md §9).
  workers: 1,
  fullyParallel: false,
  retries: 0,
  timeout: 90_000,
  expect: { timeout: 5_000 },
  outputDir: `test-results/${build}-${area}`,
  reporter: [
    ['list'],
    ['json', { outputFile: `${evidenceDir}/results-${build}-${area}.json` }],
    ['html', { outputFolder: `${evidenceDir}/playwright-report-${build}-${area}`, open: 'never' }],
  ],
  use: {
    ...devices['Desktop Chrome'],
    headless: true,
    trace: 'off',
    screenshot: 'off', // evidence screenshots are taken by the helpers, named per CLAUDE.md §10
  },
  projects: [{ name: 'chromium' }],
});
