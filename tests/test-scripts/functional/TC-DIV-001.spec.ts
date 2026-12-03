// TC-DIV-001 – Divide two numbers, including divide by zero (FR-DIV-01, FR-DIV-02).
// Draft by AI, session 2026-12-03_functional-pipeline. Expected values from tests/test-cases/functional/TC-DIV-001.md.
// Each divide-by-zero row starts on a freshly loaded page: on Prototype the page stays locked after the error.
import { test, expect } from '@playwright/test';
import { openCalculator, calculate, annotateRequirements, saveEvidence } from '../_helpers';

const zeroRows = [
  { first: '10', second: '0' },
  { first: '0', second: '0' },
  { first: '-10', second: '0' },
] as const;

test.afterEach(async ({ page }, testInfo) => saveEvidence(page, testInfo, 'TC-DIV-001'));

test('TC-DIV-001 Divide two numbers, including divide by zero', async ({ page }, testInfo) => {
  annotateRequirements(testInfo, 'FR-DIV-01', 'FR-DIV-02');

  await test.step('10 Divide 4 = 2.5', async () => {
    await openCalculator(page);
    const { answer, error } = await calculate(page, '10', '4', 'Divide', false);
    expect.soft(answer, 'answer for 10 / 4').toBe('2.5');
    expect.soft(error, 'error message for 10 / 4').toBe('');
  });

  for (const r of zeroRows) {
    await test.step(`${r.first} Divide ${r.second} -> "Divide by zero error!"`, async () => {
      await openCalculator(page); // fresh page per row
      const { answer, error } = await calculate(page, r.first, r.second, 'Divide', false);
      expect.soft(error, `error message for ${r.first} / ${r.second}`).toBe('Divide by zero error!');
      // "No numeric answer": no digits, Infinity or NaN in the Answer field.
      expect.soft(answer, `answer for ${r.first} / ${r.second} must not be numeric`).not.toMatch(/\d|Infinity|NaN/);
    });
  }
});
