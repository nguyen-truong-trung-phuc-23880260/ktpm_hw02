// TC-ADD-001 – Add two numbers (requirement FR-ADD-01). Draft by AI, session 2026-12-03_functional-pipeline.
// Expected values come from the test case file tests/test-cases/functional/TC-ADD-001.md.
import { test, expect } from '@playwright/test';
import { openCalculator, calculate, annotateRequirements, saveEvidence } from '../_helpers';

const rows = [
  { first: '2', second: '3', op: 'Add', expected: '5' },
  { first: '1.5', second: '2.25', op: 'Add', expected: '3.75' },
  { first: '-5', second: '3', op: 'Add', expected: '-2' },
] as const;

test.afterEach(async ({ page }, testInfo) => saveEvidence(page, testInfo, 'TC-ADD-001'));

test('TC-ADD-001 Add two numbers', async ({ page }, testInfo) => {
  annotateRequirements(testInfo, 'FR-ADD-01');
  await openCalculator(page);
  for (const r of rows) {
    await test.step(`${r.first} ${r.op} ${r.second} = ${r.expected}`, async () => {
      const { answer, error } = await calculate(page, r.first, r.second, r.op, false);
      expect.soft(answer, `answer for ${r.first} ${r.op} ${r.second}`).toBe(r.expected);
      expect.soft(error, `error message for ${r.first} ${r.op} ${r.second}`).toBe('');
    });
  }
});
