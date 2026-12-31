const { expect } = require('@playwright/test');

const OPERATORS = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  x: (a, b) => a * b,
  '÷': (a, b) => a / b,
};

function computeAnswer(equationText) {
  for (const [op, fn] of Object.entries(OPERATORS)) {
    if (equationText.includes(op)) {
      const [a, b] = equationText.split(op).map((part) => parseInt(part.trim(), 10));
      return fn(a, b);
    }
  }
  throw new Error(`Unable to parse equation: ${equationText}`);
}

async function openCell(page, index) {
  const cell = page.locator(`.cell[data-index="${index}"]`);
  await cell.click();
  await expect(page.locator('#modalOverlay')).toBeVisible();
  return cell;
}

async function playCell(page, index) {
  const cell = page.locator(`.cell[data-index="${index}"]`);
  const equationText = await cell.locator('.cell-equation').textContent();
  await openCell(page, index);
  await page.keyboard.type(String(computeAnswer(equationText)));
  await page.keyboard.press('Enter');
  await expect(page.locator(`.cell[data-index="${index}"].cell-player`)).toHaveCount(1);
  return { equationText, answer: computeAnswer(equationText) };
}

module.exports = { computeAnswer, openCell, playCell };