const { test, expect } = require('@playwright/test');
const { computeAnswer, openCell, playCell } = require('./helpers');

test.describe('Tic Tac Math - page load', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.cell')).toHaveCount(9);
  });

  test('loads the complete game UI', async ({ page }) => {
    await expect(page).toHaveTitle('Tic Tac Math');
    await expect(page.locator('#game-container')).toBeVisible();
    await expect(page.locator('#gameBoard')).toBeVisible();

    // Scoreboard defaults
    await expect(page.locator('#agentName')).toHaveText('Merlin');
    await expect(page.locator('#playerScore')).toHaveText('0');
    await expect(page.locator('#agentScore')).toHaveText('0');

    // Agent stage
    await expect(page.locator('#speechContent')).toContainText('Tic Tac Math');
    await expect(page.locator('.agent-stage')).toBeVisible();

    // Controls
    await expect(page.locator('#mathTypeSelect')).toHaveValue('+');
    await expect(page.locator('#complexitySelect')).toHaveValue('1');
    await expect(page.locator('#agentSelect')).toHaveValue('Merlin');
    await expect(page.locator('#resetBtn')).toBeVisible();
    await expect(page.locator('#infoBtn')).toBeVisible();
  });

  test('every empty cell shows a solvable math equation', async ({ page }) => {
    const equations = await page.locator('.cell-equation').allTextContents();
    expect(equations).toHaveLength(9);
    for (const text of equations) {
      expect(text).toMatch(/\d+\s*[+\-x÷]\s*\d+/);
      expect(() => computeAnswer(text)).not.toThrow();
    }
  });
});

test.describe('Tic Tac Math - numeric keypad modal', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.cell')).toHaveCount(9);
  });

  test('clicking an empty cell opens the modal with the cell equation', async ({ page }) => {
    const cell = page.locator('.cell[data-index="0"]');
    const equationText = await cell.locator('.cell-equation').textContent();

    await openCell(page, 0);

    await expect(page.locator('#modalOverlay')).toBeVisible();
    await expect(page.locator('#modalEquation')).toHaveText(`${equationText} = ?`);
    await expect(page.locator('#inputDisplay')).toHaveText('0');
  });

  test('submitting a correct answer marks the cell for the player', async ({ page }) => {
    await playCell(page, 0);

    await expect(page.locator('.cell[data-index="0"].cell-player')).toHaveCount(1);
    await expect(page.locator('.cell[data-index="0"]')).toBeDisabled();
    await expect(page.locator('.cell[data-index="0"]')).toContainText('✓');
    await expect(page.locator('#modalOverlay')).toBeHidden();
    // Scores only change once a game is won (3 in a row), not per answer
    await expect(page.locator('#playerScore')).toHaveText('0');
  });

  test('submitting a wrong answer marks the cell for the agent', async ({ page }) => {
    const cell = page.locator('.cell[data-index="0"]');
    const equationText = await cell.locator('.cell-equation').textContent();
    const wrongAnswer = String(computeAnswer(equationText) + 999);

    await openCell(page, 0);
    await page.keyboard.type(wrongAnswer);
    await page.keyboard.press('Enter');

    await expect(page.locator('.cell[data-index="0"].cell-agent')).toHaveCount(1);
    await expect(page.locator('.cell[data-index="0"]')).toBeDisabled();
    await expect(page.locator('.cell[data-index="0"]')).toContainText('✗');
    await expect(page.locator('#agentScore')).toHaveText('0');
  });

  test('canceling an answer leaves the cell empty', async ({ page }) => {
    await openCell(page, 0);
    await page.keyboard.press('Escape');

    await expect(page.locator('#modalOverlay')).toBeHidden();
    await expect(page.locator('.cell[data-index="0"].cell-taken')).toHaveCount(0);
    await expect(page.locator('#inputDisplay')).toHaveText('0');

    // The cell can be clicked again
    await openCell(page, 0);
    await expect(page.locator('#modalOverlay')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#modalOverlay')).toBeHidden();
  });

  test('cancel button closes the modal', async ({ page }) => {
    await openCell(page, 0);
    await page.locator('#modalCancelBtn').click();
    await expect(page.locator('#modalOverlay')).toBeHidden();
    await expect(page.locator('.cell[data-index="0"].cell-taken')).toHaveCount(0);
  });

  test('keypad clear and delete buttons work', async ({ page }) => {
    await openCell(page, 0);

    await page.keyboard.type('12');
    await expect(page.locator('#inputDisplay')).toHaveText('12');

    await page.locator('#clearBtn').click();
    await expect(page.locator('#inputDisplay')).toHaveText('0');

    await page.keyboard.type('34');
    await expect(page.locator('#inputDisplay')).toHaveText('34');

    await page.locator('#deleteBtn').click();
    await expect(page.locator('#inputDisplay')).toHaveText('3');

    await page.locator('#deleteBtn').click();
    await expect(page.locator('#inputDisplay')).toHaveText('0');

    await page.keyboard.press('Escape');
  });

  test('keypad digit buttons enter digits', async ({ page }) => {
    await openCell(page, 0);

    await page.locator('.keypad-btn[data-key="5"]').click();
    await page.locator('.keypad-btn[data-key="3"]').click();
    await expect(page.locator('#inputDisplay')).toHaveText('53');

    await page.locator('#modalSubmitBtn').click();
    await expect(page.locator('.cell[data-index="0"]')).toBeDisabled();
  });

  test('keyboard input submits the answer', async ({ page }) => {
    const cell = page.locator('.cell[data-index="0"]');
    const equationText = await cell.locator('.cell-equation').textContent();

    await openCell(page, 0);
    await page.keyboard.type(String(computeAnswer(equationText)));
    await page.keyboard.press('Enter');

    await expect(page.locator('.cell[data-index="0"].cell-player')).toHaveCount(1);
    // Scores only change once a game is won
    await expect(page.locator('#playerScore')).toHaveText('0');
  });

  test('backspace key deletes the last digit', async ({ page }) => {
    await openCell(page, 0);

    await page.keyboard.type('45');
    await expect(page.locator('#inputDisplay')).toHaveText('45');
    await page.keyboard.press('Backspace');
    await expect(page.locator('#inputDisplay')).toHaveText('4');
    await page.keyboard.press('Escape');
  });
});
