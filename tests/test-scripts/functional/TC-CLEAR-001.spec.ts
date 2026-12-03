// TC-CLEAR-001 – Clear resets the answer, error and Integers only (FR-CLEAR-01). State transition S1, S2.
// Draft by AI, session 2026-12-03_functional-pipeline. Expected values from tests/test-cases/functional/TC-CLEAR-001.md.
// Not tested after divide by zero (page locked on Prototype).
import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { openCalculator, calculate, annotateRequirements, saveEvidence, readAnswer, readError, SEL, OPS } from '../_helpers';

async function checkAfterClear(page: Page, label: string, first: string, second: string, opValue: string) {
  await page.click(SEL.clear);
  expect.soft(await readAnswer(page), `${label}: Answer empty after Clear`).toBe('');
  expect.soft(await readError(page), `${label}: error message empty after Clear`).toBe('');
  expect.soft(await page.locator(SEL.integersOnly).isChecked(), `${label}: Integers only unchecked after Clear`).toBe(false);
  expect.soft(await page.locator(SEL.first).inputValue(), `${label}: First number kept`).toBe(first);
  expect.soft(await page.locator(SEL.second).inputValue(), `${label}: Second number kept`).toBe(second);
  expect.soft(await page.locator(SEL.operation).inputValue(), `${label}: Operation kept`).toBe(opValue);
}

test.afterEach(async ({ page }, testInfo) => saveEvidence(page, testInfo, 'TC-CLEAR-001'));

test('TC-CLEAR-001 Clear resets the answer, error and Integers only', async ({ page }, testInfo) => {
  annotateRequirements(testInfo, 'FR-CLEAR-01');

  await test.step('S1: Clear after an answer (10 / 4, Integers only checked)', async () => {
    await openCalculator(page);
    const { answer } = await calculate(page, '10', '4', 'Divide', true);
    expect.soft(answer, 'S1 state before Clear: Answer 2').toBe('2');
    await checkAfterClear(page, 'S1', '10', '4', OPS.Divide);
  });

  await test.step('S2: Clear after an input error (abc + 3)', async () => {
    await openCalculator(page); // fresh page
    const { error } = await calculate(page, 'abc', '3', 'Add', false);
    expect.soft(error, 'S2 state before Clear: error shown').toBe('Number 1 is not a number');
    await checkAfterClear(page, 'S2', 'abc', '3', OPS.Add);
  });
});
