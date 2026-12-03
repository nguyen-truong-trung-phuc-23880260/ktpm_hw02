// TC-CAT-001 – Concatenate joins the inputs as text (FR-CAT-01).
// Draft by AI, session 2026-12-03_functional-pipeline. Expected values from tests/test-cases/functional/TC-CAT-001.md.
import { test, expect } from '@playwright/test';
import { openCalculator, calculate, annotateRequirements, saveEvidence } from '../_helpers';

const rows = [
  { first: 'ab', second: 'cd', expected: 'abcd' },
  { first: '1', second: '2', expected: '12' },
  { first: '-1', second: '2', expected: '-12' },
  { first: 'abc', second: 'x', expected: 'abcx' },
] as const;

test.afterEach(async ({ page }, testInfo) => saveEvidence(page, testInfo, 'TC-CAT-001'));

test('TC-CAT-001 Concatenate joins the inputs as text', async ({ page }, testInfo) => {
  annotateRequirements(testInfo, 'FR-CAT-01');
  await openCalculator(page);
  for (const r of rows) {
    await test.step(`${r.first} . ${r.second} = ${r.expected}`, async () => {
      // Integers only is not touched: it is disabled for Concatenate (checked in GUI).
      const { answer, error } = await calculate(page, r.first, r.second, 'Concatenate');
      expect.soft(answer, `answer for ${r.first} . ${r.second}`).toBe(r.expected);
      expect.soft(error, `error message for ${r.first} . ${r.second}`).not.toContain('is not a number');
    });
  }
});
