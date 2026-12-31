# Quick Start Guide - Tic Tac Math

## 🎮 How to Play

### Game Objective
Get three in a row (horizontally, vertically, or diagonally) before your agent opponent does!

### Basic Gameplay

1. **Tap an Empty Cell**
   - A custom numeric keypad modal will appear
   - The cell displays a math equation (e.g., "7 + 5 = ?")

2. **Enter Your Answer**
   - Use the numeric keypad (0-9)
   - Use Delete (⌫) to remove last digit
   - Use Clear (C) to start over
   - Alternatively, use physical keyboard: 0-9, Backspace

3. **Submit Your Answer**
   - Tap "Check Answer" button
   - Or press Enter key

4. **See Results**
   - ✓ **Correct**: Cell turns green, you get a point
   - ✗ **Incorrect**: Cell turns red, agent gets a point
   - Agent takes next turn after a brief "thinking" delay

5. **Win the Game**
   - First to get three in a row wins!
   - Score is tracked across multiple games

---

## ⚙️ Configuration Options

### Math Type
Change the type of equations:
- **Addition (+)**: e.g., 7 + 5 = ?
- **Subtraction (−)**: e.g., 12 − 3 = ?
- **Multiplication (×)**: e.g., 6 × 8 = ?
- **Division (÷)**: e.g., 40 ÷ 5 = ?

### Complexity
Adjust the size of numbers:
- **1's**: 1-9 (easiest, great for kids)
- **10's**: 1-99 (medium difficulty)
- **100's**: 1-999 (hardest, challenge mode)

### Agent Selection
Choose your opponent from 10 classic Microsoft Agents:
- Merlin (wizard, default)
- Clippy (paperclip)
- Bonzi (monkey)
- Genie (genie)
- Peedy (parrot)
- Rover (dog)
- Rocky (snowman)
- Genius (glasses-wearing)
- F1 (car)
- Links (golf ball)

Each agent has unique animations and personality!

---

## 📱 Mobile Tips

### Touch Optimization
- All buttons are large (64px+) for easy tapping
- Numeric keypad **prevents native keyboard** from pushing your view
- Works great on phones, tablets, and desktops

### Keyboard Support
While the modal is open:
| Key | Action |
|-----|--------|
| 0-9 | Add digit |
| Backspace | Delete last digit |
| Enter | Submit answer |
| Escape | Cancel input |

---

## 🏆 Winning Strategies

### Easy Mode (1's)
- Single-digit math is fast
- Speed over accuracy
- Great for practicing quick mental math

### Medium Mode (10's)
- Two-digit numbers require more thinking
- Balance speed and accuracy
- Good challenge for older kids and adults

### Hard Mode (100's)
- Three-digit numbers are tough!
- Slows down both player and agent
- True test of math skills

### Agent Tips
- The agent responds randomly to any open cell
- It's not AI-strategic, but fair and fun
- Takes 1-3 seconds to "think" (adds suspense)

---

## 🎨 Visual Guide

### Game Board Layout

```
┌──────────────────────────────┐
│  Agent Stage (Top)           │
│  [Agent Icon] [Speech Bubble] │
│  Player: 2  vs  Agent: 1     │
├──────────────────────────────┤
│                              │
│      Game Board (Middle)     │
│    ┌─────┬─────┬─────┐      │
│    │5+3  │7-2  │8×4  │      │
│    │ ✓   │     │     │      │
│    ├─────┼─────┼─────┤      │
│    │12÷3 │9+6  │20-8 │      │
│    │     │ ✗   │     │      │
│    ├─────┼─────┼─────┤      │
│    │14÷2 │3×3  │50+1 │      │
│    │     │     │     │      │
│    └─────┴─────┴─────┘      │
│                              │
├──────────────────────────────┤
│  Controls (Bottom)           │
│  [Reset]  [Config] [Info]    │
└──────────────────────────────┘
```

### Color Meanings

- 🟢 **Green with ✓**: Your correct answer
- 🔴 **Red with ✗**: Incorrect (agent's turn)
- 🟠 **Orange**: Empty cell, ready to answer
- **Purple/Pink/Blue**: Decorative cell gradients

---

## 🔄 Resetting the Game

### New Game Button
Click the **🔄 New Game** button to:
- Clear the board
- Reset all cells
- Keep your scores
- Keep your settings

### Your Scores Reset When:
- You close and reopen the browser (browser cache cleared)
- You clear localStorage manually
- You sign out

---

## ❓ Frequently Asked Questions

### Q: Why does the agent get a turn immediately?
**A:** It doesn't! After you answer a question, there's a brief delay (1-3 seconds) while the agent "thinks." This adds suspense and feels more natural.

### Q: Can I change the math type mid-game?
**A:** Yes! Changing any setting will immediately reset the board and start a new game. Your scores are preserved.

### Q: What if I enter a wrong answer by mistake?
**A:** The cell will be marked as incorrect and the agent gets a point. You can't undo it, so be careful!

### Q: Will my settings be saved?
**A:** Yes! Your favorite math type, complexity level, and chosen agent are saved to your device. They'll be there next time you play.

### Q: How do I mute the agent?
**A:** Your device volume settings control the agent's voice. Mute your device to silence all sound.

### Q: Can I play on a phone?
**A:** Absolutely! The game is fully optimized for mobile. The numeric keypad prevents your keyboard from blocking the view.

### Q: Does this work offline?
**A:** Yes! Tic Tac Math is a Progressive Web App (PWA). After your first visit, it caches everything and works offline.

---

## 🚀 Advanced Tips

### Keyboard-Only Play
If you have a keyboard:
1. Tap the cell with mouse/touch
2. Type digits (0-9) into the keypad
3. Press Enter to submit
4. Or Escape to cancel

### Score Strategy
- **Long game** (easier): More moves = more scoring opportunities
- **Quick game** (harder): Fewer moves, higher stakes

### Agent Characteristics
- Merlin (wizard): Thoughtful, wise responses
- Clippy (paperclip): Enthusiastic, encouraging
- Bonzi (monkey): Fun, energetic personality

Pick your favorite and get familiar with their animations!

---

## 📞 Need Help?

### In-Game Help
Click the **ℹ️ Info** button for game instructions and credits.

### Troubleshooting

**Problem**: Agent animations not working
- **Solution**: Make sure Clippy agents are enabled in browser settings

**Problem**: Settings not saving
- **Solution**: Check that localStorage is enabled in your browser

**Problem**: Numeric keypad not appearing
- **Solution**: Make sure you tapped an empty (orange) cell, not a completed one

**Problem**: Game feels slow
- **Solution**: Close other browser tabs to free up memory

---

## 🎮 Skill Progression

### Level Recommendations

**Beginner (Ages 5-7)**
- Math Type: Addition only
- Complexity: 1's (single digits)
- Agent: Merlin (encouraging)

**Intermediate (Ages 8-12)**
- Math Type: Mix of +, −, ×
- Complexity: 10's (two digits)
- Agent: Any (try them all!)

**Advanced (Ages 13+)**
- Math Type: Mix of +, −, ×, ÷
- Complexity: 100's (three digits)
- Agent: Your favorite

**Expert (Adult)**
- All settings on hard
- Time yourself!
- Try to win every game

---

## 🎉 Tips for High Scores

1. **Stay Focused**: Math requires concentration
2. **Double Check**: Verify your answer before submitting
3. **Speed vs Accuracy**: Balance is key in Tic Tac Toe
4. **Plan Ahead**: Think about board position, not just equations
5. **Practice**: The more you play, the faster you'll get

---

## 🏅 Achievements (Unofficial)

Try these challenges:
- 🥇 **Perfect Game**: Win without making a mistake
- 🥈 **Speedrun**: Win in under 5 questions per side
- 🥉 **Shutout**: Win 5 games in a row
- 🎯 **Balancer**: Win with equal score (10-10)
- 🔥 **Hot Streak**: Get 20 correct answers in a row

---

## 📱 Installing as App

### iPhone
1. Tap the **Share** button
2. Select "Add to Home Screen"
3. Tap "Add"
4. Tic Tac Math now appears as an app!

### Android
1. Tap the **Menu** button (three dots)
2. Select "Install app"
3. Confirm installation
4. Tic Tac Math now appears in your app drawer!

---

**Happy Playing! 🎮**

For more details, see [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) and [REFACTORING_GUIDE.md](REFACTORING_GUIDE.md).
