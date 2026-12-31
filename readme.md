# Tic Tac Math

Tic Tac Math is a math game that was initially created in 2003-2004 using Visual Basic 6 and Microsoft Agents. It involved a magician character named Merlin who would fly around the screen and play Tic Tac Toe using simple math equations. However, due to the discontinuation of Microsoft Agents, the game has undergone revisions and is now available as a web application.

## Web Application

The web version of Tic Tac Math was rewritten entirely in JavaScript, making it accessible and playable directly in a web browser. You can access the game at [https://liukonen.github.io/tictacmath/](https://liukonen.github.io/tictacmath/).

## Features and Revisions

- The original game was built using Visual Basic 6 and Microsoft Agents. However, due to the discontinuation of Microsoft Agents and changes in technology, the game has evolved.
- In 2020, the game was rewritten in JavaScript to create a web application version.
- The new version utilizes the MS Text-to-Speech engine to provide audio feedback during gameplay.
- The game now offers options to switch between different math types, including addition, subtraction, multiplication, and division.
- The logic from the original multiple versions of the game has been consolidated into a single program, improving maintainability and usability.

## Technologies and Learnings

- The original version of Tic Tac Math was developed using Visual Basic 6 and Microsoft Agents.
- The revised web application version is built with JavaScript and utilizes the MS Text-to-Speech engine for audio feedback.
- The developer has gained experience in Visual Basic .NET, installers (such as Nullsoft and Microsoft One-Click Installer), and working with different technologies over the years.

Please note that there are no plans to port the game to another language or platform at this time.

## About the Developer

Tic Tac Math was created by [Luke Liukonen](https://liukonen.dev). The project is a testament to the developer's early exploration of programming and continuous learning and adaptation to changing technologies.

## License

This project is licensed under the [MIT License](LICENSE).

## 🧪 Testing

Tic Tac Math is covered by end-to-end tests using [Playwright](https://playwright.dev/). The tests load the site from the `docs/` folder (served by a local static server) and exercise the full game: page load, equations, settings, gameplay, scoring, reset, and win/tie conditions.

### Run the tests locally

```bash
npm install            # install Playwright and browsers (first time only)
npx playwright install chromium   # install the Chromium browser
npm test               # run all tests (headless, on Desktop Chrome and mobile Chrome)
npm run test:headed    # run with a visible browser window
npm run test:ui        # run with the Playwright UI mode
npm run test:report    # show the HTML test report after a run
```

### What the tests cover

| Test suite | Coverage |
|------------|----------|
| `game.spec.js` | Page load, equation rendering, numeric keypad modal (correct/wrong/cancel/clear/delete), keyboard input (digits, Backspace, Enter, Escape), keypad button clicks |
| `settings.spec.js` | Math type, complexity, agent selection changes; persistence via localStorage across reloads; settings changes resetting the board; reset button behavior; info modal open/close |
| `win-conditions.spec.js` | Deterministic win test (player completes diagonal) and tie test (board fills with no winner) using a stubbed `Math.random()` so the agent always picks the lowest empty cell |

### CI

A GitHub Actions workflow (`.github/workflows/playwright.yml`) runs the full test suite on every push and pull request against `master`/`main`. It installs dependencies, installs Chromium with system dependencies, runs `npm test`, and uploads the Playwright HTML report as an artifact on failure.

