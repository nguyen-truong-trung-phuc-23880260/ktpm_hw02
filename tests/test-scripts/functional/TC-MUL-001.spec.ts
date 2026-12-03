// TC-MUL-001 – Multiply two numbers (requirement FR-MUL-01). Draft by AI, session 2026-12-03_functional-pipeline.
// Expected values come from the test case file tests/test-cases/functional/TC-MUL-001.md.
// Row 2 (-3 x 4 = -12) is an assumed expectation (arithmetic convention), see the test case note.
import { test, expect } from '@playwright/test';
import { openCalculator, calculate, annotateRequirements, saveEvidence } from '../_helpers';

const rows = [
  { first: '4', second: '2.5', op: 'Multiply', expected: '10' },
  { first: '-3', second: '4', op: 'Multiply', expected: '-12' }, // assumed expectation: arithmetic convention, not observed on Prototype
] as const;

test.afterEach(async ({ page }, testInfo) => saveEvidence(page, testInfo, 'TC-MUL-001'));

test('TC-MUL-001 Multiply two numbers', async ({ page }, testInfo) => {
  annotateRequirements(testInfo, 'FR-MUL-01');
  await openCalculator(page);
  for (const r of rows) {
    await test.step(`${r.first} ${r.op} ${r.second} = ${r.expected}`, async () => {
      const { answer, error } = await calculate(page, r.first, r.second, r.op, false);
      expect.soft(answer, `answer for ${r.first} ${r.op} ${r.second}`).toBe(r.expected);
      expect.soft(error, `error message for ${r.first} ${r.op} ${r.second}`).toBe('');
    });
  }
});
