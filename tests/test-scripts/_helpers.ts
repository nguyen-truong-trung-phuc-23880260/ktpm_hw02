// Shared helpers for all HW02 areas (created in session 2026-12-03_functional-pipeline).
// Only the SUT page is opened (CLAUDE.md §9). The build is chosen in the page's Build selector.
import { expect } from '@playwright/test';
import type { Page, TestInfo } from '@playwright/test';

export const SUT_URL = 'https://testsheepnz.github.io/BasicCalculator.html';

// Real option values of #selectBuild, read from the page on 2026-12-03 (0 = Prototype, 6 = Build 6).
export const BUILD_VALUES = { prototype: '0', build6: '6' } as const;
export type BuildName = keyof typeof BUILD_VALUES;

// Real option values of #selectOperationDropdown (same on Prototype and Build 6).
export const OPS = { Add: '0', Subtract: '1', Multiply: '2', Divide: '3', Concatenate: '4' } as const;
export type OpName = keyof typeof OPS;

export const SEL = {
  build: '#selectBuild',
  first: '#number1Field',
  second: '#number2Field',
  operation: '#selectOperationDropdown',
  calculate: '#calculateButton',
  answer: '#numberAnswerField',
  integersOnly: '#integerSelect',
  clear: '#clearButton',
  error: '#errorMsgField',
} as const;

const READ_TIMEOUT = 2_000; // short explicit timeout for reads (skill §2.6)

export function currentBuild(): BuildName {
  const b = process.env.BUILD;
  if (b !== 'build6' && b !== 'prototype') {
    throw new Error(`BUILD must be "build6" or "prototype" (got "${b}"). Use tests/test-scripts/run.js.`);
  }
  return b;
}

/** Load the SUT page and select the build under test. */
export async function openCalculator(page: Page): Promise<void> {
  await page.goto(SUT_URL);
  await page.selectOption(SEL.build, BUILD_VALUES[currentBuild()]);
  await expect(page.locator(SEL.build)).toHaveValue(BUILD_VALUES[currentBuild()]);
}

/** Fill both inputs, choose the operation and (if given) set Integers only. */
export async function fillCalculation(
  page: Page,
  first: string,
  second: string,
  op: OpName,
  integersOnly?: boolean,
): Promise<void> {
  await page.fill(SEL.first, first);
  await page.fill(SEL.second, second);
  await page.selectOption(SEL.operation, OPS[op]);
  if (integersOnly !== undefined) {
    await page.locator(SEL.integersOnly).setChecked(integersOnly);
  }
}

/**
 * Click Calculate and wait until the calculation has finished: either the Calculate button is enabled
 * again (normal end, after the page's random 0–1000 ms delay) or an error message is shown
 * (on Prototype, divide by zero shows the error but leaves the page locked). No fixed sleeps.
 */
export async function clickCalculate(page: Page): Promise<void> {
  await page.click(SEL.calculate);
  await page.waitForFunction(
    ([btn, err]) => {
      const b = document.querySelector(btn) as HTMLInputElement | null;
      const e = document.querySelector(err);
      return (b !== null && !b.disabled) || (e !== null && (e.textContent ?? '').trim() !== '');
    },
    [SEL.calculate, SEL.error],
    { timeout: 5_000 },
  );
}

export async function readAnswer(page: Page): Promise<string> {
  return page.locator(SEL.answer).inputValue({ timeout: READ_TIMEOUT });
}

export async function readError(page: Page): Promise<string> {
  return ((await page.locator(SEL.error).textContent({ timeout: READ_TIMEOUT })) ?? '').trim();
}

/** Do one calculation and return what the page shows. */
export async function calculate(
  page: Page,
  first: string,
  second: string,
  op: OpName,
  integersOnly?: boolean,
): Promise<{ answer: string; error: string }> {
  await fillCalculation(page, first, second, op, integersOnly);
  await clickCalculate(page);
  return { answer: await readAnswer(page), error: await readError(page) };
}

/** Add the requirement IDs as an annotation (traceability in the JSON/HTML report). */
export function annotateRequirements(testInfo: TestInfo, ...ids: string[]): void {
  testInfo.annotations.push({ type: 'requirements', description: ids.join(', ') });
}

/**
 * Save one evidence screenshot per test as
 * tests/test-runs/<build>/evidence/<TC-ID>_<build>_<pass|fail>.png (CLAUDE.md §10).
 * Call from test.afterEach. Soft-assertion failures count as fail.
 */
export async function saveEvidence(page: Page, testInfo: TestInfo, tcId: string): Promise<void> {
  const build = currentBuild();
  const failed = testInfo.errors.length > 0 || testInfo.status !== testInfo.expectedStatus;
  const result = failed ? 'fail' : 'pass';
  const path = `tests/test-runs/${build}/evidence/${tcId}_${build}_${result}.png`;
  await page.screenshot({ path, fullPage: true }).catch(() => undefined);
  testInfo.annotations.push({ type: 'evidence', description: path });
}
