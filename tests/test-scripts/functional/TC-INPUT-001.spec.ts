// TC-INPUT-001 – Reject non-numeric input for arithmetic operations (FR-INPUT-01).
// Draft by AI, session 2026-12-03_functional-pipeline. Expected values from tests/test-cases/functional/TC-INPUT-001.md.
// Rows 2-4 are not each observed on Prototype (test case note); each row starts on a fresh page,
// so the Answer field is empty before Calculate.
import { test, expect } from '@playwright/test';
import { openCalculator, calculate, annotateRequirements, saveEvidence } from '../_helpers';

const rows = [
  { first: 'abc', second: '3', op: 'Add', message: 'Number 1 is not a number' },
  { first: '1,5', second: '2', op: 'Multiply', message: 'Number 1 is not a number' },
  { first: '4', second: 'abc', op: 'Subtract', message: 'Number 2 is not a number' },
  { first: '8', second: 'abc', op: 'Divide', message: 'Number 2 is not a number' },
] as const;

test.afterEach(async ({ page }, testInfo) => saveEvidence(page, testInfo, 'TC-INPUT-001'));

test('TC-INPUT-001 Reject non-numeric input for arithmetic operations', async ({ page }, testInfo) => {
  annotateRequirements(testInfo, 'FR-INPUT-01');
  for (const r of rows) {
    await test.step(`${r.first} ${r.op} ${r.second} -> "${r.message}"`, async () => {
      await openCalculator(page); // fresh page per row
      const { answer, error } = await calculate(page, r.first, r.second, r.op, false);
      expect.soft(error, `error message for ${r.first} ${r.op} ${r.second}`).toBe(r.message);
      expect.soft(answer, `answer for ${r.first} ${r.op} ${r.second} must stay empty`).toBe('');
    });
  }
});
