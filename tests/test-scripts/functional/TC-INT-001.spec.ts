// TC-INT-001 – Integers only cuts the answer toward zero (FR-INT-01). Decision table R1-R5.
// Draft by AI, session 2026-12-03_functional-pipeline. Expected values from tests/test-cases/functional/TC-INT-001.md.
import { test, expect } from '@playwright/test';
import { openCalculator, calculate, annotateRequirements, saveEvidence } from '../_helpers';

const rules = [
  { rule: 'R1', first: '10', second: '4', op: 'Divide', integersOnly: false, expected: '2.5' },
  { rule: 'R2', first: '10', second: '4', op: 'Divide', integersOnly: true, expected: '2' },
  { rule: 'R3', first: '7.9', second: '2', op: 'Add', integersOnly: true, expected: '9' },
  { rule: 'R4', first: '-5', second: '2', op: 'Divide', integersOnly: true, expected: '-2' },
  { rule: 'R5', first: '-7.5', second: '1', op: 'Add', integersOnly: true, expected: '-6' },
] as const;

test.afterEach(async ({ page }, testInfo) => saveEvidence(page, testInfo, 'TC-INT-001'));

test('TC-INT-001 Integers only cuts the answer toward zero', async ({ page }, testInfo) => {
  annotateRequirements(testInfo, 'FR-INT-01');
  await openCalculator(page);
  for (const r of rules) {
    await test.step(`${r.rule}: ${r.first} ${r.op} ${r.second}, integers only ${r.integersOnly} = ${r.expected}`, async () => {
      const { answer, error } = await calculate(page, r.first, r.second, r.op, r.integersOnly);
      expect.soft(answer, `${r.rule} answer`).toBe(r.expected);
      expect.soft(error, `${r.rule} error message`).toBe('');
    });
  }
});
