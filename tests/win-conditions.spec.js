const { test, expect } = require('@playwright/test');
const { computeAnswer } = require('./helpers');

test.describe('Tic Tac Math - win and tie conditions', () => {
  // Make the agent deterministic: it always picks the first (lowest-index)
  // empty cell and takes the minimum "thinking" delay. Game outcomes then
  // depend only on the player's moves.
  test.beforeEach(async ({ context, page }) => {
    await context.addInitScript(() => {
      window.Math.random = () => 0;
    });
    await page.goto('/');
    await expect(page.locator('.cell')).toHaveCount(9);
  });

  async function answerCell(page, index) {
    const cell = page.locator(`.cell[data-index="${index}"]`);
    const equationText = await cell.locator('.cell-equation').textContent();
    await cell.click();
    await expect(page.locator('#modalOverlay')).toBeVisible();
    await page.keyboard.type(String(computeAnswer(equationText)));
    await page.keyboard.press('Enter');
    await expect(page.locator(`.cell[data-index="${index}"].cell-player`)).toHaveCount(1);
  }

  function expectAgentCell(page, index) {
    return expect(page.locator(`.cell[data-index="${index}"].cell-agent`)).toHaveCount(1);
  }

  test('player wins by completing three in a row', async ({ page }) => {
    // With the deterministic agent, the agent takes cells 1, then 2.
    // The player takes 0, 4 and completes the 0-4-8 diagonal.
    await answerCell(page, 0);
    await expectAgentCell(page, 1);

    await answerCell(page, 4);
    await expectAgentCell(page, 2);

    await answerCell(page, 8);

    // Game over: player score increments and the game speaks the win message.
    await expect(page.locator('#playerScore')).toHaveText('1', { timeout: 10000 });
    await expect(page.locator('#speechContent')).toContainText('won', { timeout: 10000 });
  });

  test('game ends in a tie when the board fills with no winner', { timeout: 60000 }, async ({ page }) => {
    // Deterministic agent picks the lowest empty cell each turn:
    // cells 1, 4, 5, 6, 8 are answered by the player;
    // the agent takes 0, 2, 3 and 7.
    const playerCells = [1, 4, 5, 6, 8];
    const agentCells = [0, 2, 3, 7];

    for (let i = 0; i < playerCells.length; i++) {
      await answerCell(page, playerCells[i]);
      if (i < agentCells.length) {
        await expectAgentCell(page, agentCells[i]);
      }
    }

    // Full board, no winner: tie game-over message.
    await expect(page.locator('.cell-taken')).toHaveCount(9);
    await expect(page.locator('#speechContent')).toContainText('tie', { timeout: 10000 });
  });
});
