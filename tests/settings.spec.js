const { test, expect } = require('@playwright/test');
const { computeAnswer, openCell, playCell } = require('./helpers');

test.describe('Tic Tac Math - settings and configuration', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.cell')).toHaveCount(9);
  });

  test('changing the math type regenerates the board and persists', async ({ page }) => {
    await page.locator('#mathTypeSelect').selectOption('-');
    await expect(page.locator('#mathTypeSelect')).toHaveValue('-');

    const equations = await page.locator('.cell-equation').allTextContents();
    expect(equations).toHaveLength(9);
    for (const text of equations) {
      expect(text).toContain('-');
    }

    // Setting persists across reloads (localStorage)
    await page.reload();
    await expect(page.locator('.cell')).toHaveCount(9);
    await expect(page.locator('#mathTypeSelect')).toHaveValue('-');
    const reloaded = await page.locator('.cell-equation').allTextContents();
    for (const text of reloaded) {
      expect(text).toContain('-');
    }
  });

  test('changing the complexity regenerates the board and persists', async ({ page }) => {
    await page.locator('#complexitySelect').selectOption('3');
    await expect(page.locator('#complexitySelect')).toHaveValue('3');
    await expect(page.locator('.cell')).toHaveCount(9);

    await page.reload();
    await expect(page.locator('.cell')).toHaveCount(9);
    await expect(page.locator('#complexitySelect')).toHaveValue('3');
  });

  test('changing the agent updates the agent name and persists', async ({ page }) => {
    await page.locator('#agentSelect').selectOption('Clippy');
    await expect(page.locator('#agentName')).toHaveText('Clippy');

    await page.reload();
    await expect(page.locator('.cell')).toHaveCount(9);
    await expect(page.locator('#agentSelect')).toHaveValue('Clippy');
    await expect(page.locator('#agentName')).toHaveText('Clippy');
  });

  test('changing a setting resets the board', async ({ page }) => {
    // Open the input modal for cell 0 so the board has a pending move
    await openCell(page, 0);
    await expect(page.locator('#modalOverlay')).toBeVisible();

    // Changing a setting regenerates the board: cell 0 is empty again and
    // every cell now shows a subtraction equation.
    await page.locator('#mathTypeSelect').selectOption('-');
    await expect(page.locator('.cell[data-index="0"].cell-taken')).toHaveCount(0);
    await expect(page.locator('.cell')).toHaveCount(9);

    const equations = await page.locator('.cell-equation').allTextContents();
    for (const text of equations) {
      expect(text).toContain('-');
    }
  });

  test('agent takes its turn after the player answers', async ({ page }) => {
    // Play one cell and let the agent respond; the agent always moves into
    // an empty cell, so exactly two cells end up taken.
    await playCell(page, 0);
    await expect(page.locator('.cell-taken')).toHaveCount(2, { timeout: 10000 });

    const takenCells = page.locator('.cell-taken');
    const count = await takenCells.count();
    let agentCount = 0;
    for (let i = 0; i < count; i++) {
      if (await takenCells.nth(i).evaluate((el) => el.classList.contains('cell-agent'))) {
        agentCount++;
      }
    }
    expect(agentCount).toBe(1);
  });

  test('reset button starts a new board while keeping scores and settings', async ({ page }) => {
    await playCell(page, 0);
    await page.locator('#resetBtn').click();

    // Let any in-flight agent timer settle so assertions are deterministic.
    await page.waitForTimeout(2500);

    await expect(page.locator('.cell')).toHaveCount(9);
    await expect(page.locator('#playerScore')).toHaveText('0');
    await expect(page.locator('#agentScore')).toHaveText('0');
    await expect(page.locator('#mathTypeSelect')).toHaveValue('+');
    await expect(page.locator('#complexitySelect')).toHaveValue('1');
    await expect(page.locator('#agentSelect')).toHaveValue('Merlin');
  });

  test('info modal opens, shows instructions, and closes', async ({ page }) => {
    await page.locator('#infoBtn').click();
    await expect(page.locator('#infoModal')).toBeVisible();
    await expect(page.locator('#infoModal')).toContainText('How to Play');
    await expect(page.locator('#infoModal')).toContainText('Tic Tac Math');

    await page.locator('#closeInfoBtn').click();
    await expect(page.locator('#infoModal')).toBeHidden();

    // Clicking the backdrop also closes the modal
    await page.locator('#infoBtn').click();
    await expect(page.locator('#infoModal')).toBeVisible();
    await page.locator('#infoModal').click({ position: { x: 10, y: 10 } });
    await expect(page.locator('#infoModal')).toBeHidden();
  });
});
