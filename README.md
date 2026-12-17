# 🏎️ Player vs Computer – Car Racing Game

A **2D arcade-style car racing game** where a human player races against a computer-controlled opponent. Built entirely with vanilla **HTML, CSS, and JavaScript** — no frameworks, no libraries, no external dependencies.

---

## 👩‍🎓 Student Information

| Field             | Detail                                  |
|-------------------|-----------------------------------------|
| **Student Name**  | Sushmita Singh                          |
| **Enrollment No.**| 0818CS241332                            |
| **Project Title** | Player vs Computer – Car Racing Game    |
| **Technologies**  | HTML5, CSS3, Vanilla JavaScript         |

---

## ✨ Features

### Core Gameplay
- **Player vs Computer** — genuine AI racing opponent, not a 2-player or solo dodging game
- **3 Difficulty Levels** — Easy, Medium, and Hard (affects AI speed, obstacles, and reaction time)
- **Computer AI Opponent** — avoids obstacles, changes lanes intelligently, varies speed, competes with the player
- **Dynamic Obstacle Generation** — randomly spawned traffic cars scroll down the road
- **AABB Collision Detection** — accurate bounding-box checks for player, computer, and all obstacles
- **Score Tracking** — distance-based scoring for both player and computer displayed in real-time
- **Race Timer** — 90-second countdown; race ends when time runs out or finish distance is reached
- **Race Progress Bar** — gradient bar showing how close the leading car is to the finish line
- **Win / Lose / Tie / Crash** — four distinct end-of-race outcomes with appropriate messages

### Visual Design
- **CSS-Drawn Cars** — player (blue), computer (red), and obstacles (6 color variants) rendered entirely in CSS — no images
- **Animated Lane Markings** — dashed road lines scroll downward, speed reacts to player acceleration
- **Neon Arcade Theme** — dark background, glowing cyan/green/amber text, gradient buttons
- **3-Lane Racing Track** — centered road with green grass shoulders and edge lines

### Extra Features
- **Countdown Sequence** — 3… 2… 1… GO! with sound effects before each race
- **Sound Effects** — synthesised beeps for countdown, start, crash, win, and lose (Web Audio API — no files)
- **Pause / Resume** — via button, Space bar, Escape, or P key
- **High Score Persistence** — best score saved to Local Storage and displayed across sessions
- **Responsive Layout** — scales down for tablets and phones with 4 breakpoints
- **Restart & Reset Buttons** — restart keeps difficulty; reset clears everything and returns to menu

---

## 🛠️ Technologies Used

| Technology        | Purpose                                                |
|-------------------|--------------------------------------------------------|
| **HTML5**         | Semantic page structure, game containers, overlays     |
| **CSS3**          | Animations, car illustrations, responsive design       |
| **JavaScript ES6**| Game loop, AI, collision detection, DOM manipulation    |
| **Web Audio API** | Synthesised sound effects (no external audio files)    |
| **Local Storage** | Persistent high-score tracking                         |

---

## 📁 Project Structure

```
car-racing-game/
│
├── index.html          # Main HTML file — game structure
├── style.css           # All styling, animations, responsive design
├── script.js           # Complete game logic, AI, event handling
├── assets/             # (Optional) sound files or images
├── README.md           # This file
└── PROJECT_REPORT.md   # Detailed college project report
```

---

## 🚀 How to Run

1. **Download or clone** this project folder.
2. Open **`index.html`** in any modern web browser (Chrome, Firefox, Edge, Safari).
3. **No server, no build tools, no installation required** — it runs directly in the browser.

> **Tip:** For the best experience, use Google Chrome on a desktop/laptop.

---

## 🎮 Keyboard Controls

| Key              | Action                  |
|------------------|-------------------------|
| `Arrow Left ←`   | Move car left           |
| `Arrow Right →`  | Move car right          |
| `Arrow Up ↑`     | Accelerate              |
| `Arrow Down ↓`   | Brake / slow down       |
| `Space`          | Pause / Resume          |
| `Escape`         | Pause / Resume          |
| `P`              | Pause / Resume          |

---

## 📏 Game Rules

1. **Race against the computer** on a 3-lane road for 90 seconds (or until someone reaches the finish distance).
2. **Avoid obstacles** — crashing into a traffic car or the computer car ends the game immediately (you lose).
3. The **computer also races** and can hit obstacles (it loses points but doesn't crash out).
4. **Highest score wins** when the race ends by timer or finish line.
5. **Accelerate wisely** — going faster earns more distance/score but obstacles approach quicker.
6. **Difficulty matters** — higher difficulty means faster AI, more obstacles, and quicker AI reactions.

---

## 🖼️ Screenshots

> Run the game in your browser and use **Ctrl + Shift + S** (or the Snipping Tool / screenshot shortcut) to capture:
> 1. **Start Screen** — the welcome menu with title, instructions, and difficulty selector
> 2. **Gameplay Screen** — active race showing both cars, obstacles, HUD, and progress bar
> 3. **Winning Screen** — game-over overlay showing "YOU WIN!" with final scores
> 4. **Losing Screen** — game-over overlay showing "CRASHED!" or "Computer Wins!"

---

## 📜 License

This project is created for **educational purposes** as part of a college practical assignment.

---

*Made with ❤️ by Sushmita Singh*
