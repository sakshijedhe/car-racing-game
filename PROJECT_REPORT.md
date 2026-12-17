# PROJECT REPORT

## Player vs Computer – Car Racing Game

---

**Student Name:** Sushmita Singh  
**Enrollment Number:** 0818CS241332  
**Project Title:** Player vs Computer – Car Racing Game  
**Technologies:** HTML5, CSS3, Vanilla JavaScript  
**Date:** November 2026

---

## Table of Contents

1. [Game Introduction](#1-game-introduction)
2. [Game Rules](#2-game-rules)
3. [Game Interface Design](#3-game-interface-design)
4. [Technology Used](#4-technology-used)
5. [Implementation](#5-implementation)
6. [Game Screenshots](#6-game-screenshots)
7. [Conclusion](#7-conclusion)

---

## 1. Game Introduction

### 1.1 Concept

This project is a **2D top-down arcade-style car racing game** built entirely with web technologies — HTML5, CSS3, and vanilla JavaScript. The game pits a human player against a computer-controlled AI opponent in a head-to-head race on a vertically scrolling 3-lane track.

The game draws inspiration from classic retro racing arcade games where the goal is simple yet engaging: drive as fast as you can, avoid obstacles on the road, and finish with a higher score than your opponent. The top-down perspective gives a clear view of the track, both cars, and incoming obstacles, making the gameplay intuitive and fast-paced.

What makes this project unique is that **no external images, libraries, or frameworks** are used. The cars are drawn entirely using CSS properties such as `border-radius`, gradients, and pseudo-elements (`::before`, `::after`). Sound effects are synthesized at runtime using the Web Audio API. The entire game is self-contained in just three files: `index.html`, `style.css`, and `script.js`.

### 1.2 Objective

The player's objective is to race against a computer-controlled car on a 3-lane track. During the race, the player must:

- **Navigate** their car across three lanes to avoid randomly generated obstacles.
- **Manage speed** using the accelerate and brake controls to maintain an optimal pace.
- **Cover the maximum distance** before the race timer runs out.
- **Outscore the computer** — the car with the highest score at the end of the race wins.

The computer opponent is not just a passive participant. It has its own AI logic that scans ahead for obstacles, makes lane-change decisions, and adjusts its speed dynamically based on the difficulty level selected by the player. This creates a genuinely competitive racing experience.

---

## 2. Game Rules

### 2.1 Controls

The game is controlled entirely via the keyboard:

| Key | Action |
|-----|--------|
| `Arrow Left` ← | Move the player's car one lane to the left |
| `Arrow Right` → | Move the player's car one lane to the right |
| `Arrow Up` ↑ | Accelerate (increase speed) |
| `Arrow Down` ↓ | Brake (decrease speed) |
| `Space` / `Escape` | Pause or Resume the game |

Default browser scrolling behavior for arrow keys is disabled during gameplay to prevent interference with car controls.

### 2.2 Racing Rules

- Both the player and the computer race on the **same 3-lane track** simultaneously.
- **Obstacles** (such as other vehicles or barriers) appear randomly on the road and scroll downward toward the cars.
- The player must **switch lanes** to avoid collisions with these obstacles.
- The computer opponent also avoids obstacles using its own AI decision-making logic.
- The road continuously scrolls to simulate forward movement, with the scroll speed tied to each car's current speed.

### 2.3 Scoring System

- **Points are awarded based on distance traveled.** The further you drive, the higher your score.
- Both the player and the computer accumulate scores independently throughout the race.
- If the **computer collides** with an obstacle, it receives a **score penalty** (points are deducted), but it continues racing.
- Scores are displayed in real-time on the game's HUD (Heads-Up Display).

### 2.4 Winning Conditions

The race concludes when one of the following occurs:

1. The **race timer reaches zero** — the car with the higher score is declared the winner.
2. A car **reaches the target finish distance** — that car wins if it has a higher score.

If the player's score is higher than the computer's score at the end, the **player wins**.

### 2.5 Losing Conditions

The player **loses** the race if:

1. The player's car **collides with an obstacle** — this results in an **instant game over** (crash).
2. The **timer runs out** and the computer has a **higher score** than the player.

The computer is more forgiving upon collision — it only loses points, it does not crash out of the race. This asymmetry adds challenge and tension to the gameplay.

---

## 3. Game Interface Design

The game interface is divided into three primary screens, each serving a distinct purpose. The overall visual theme is **dark with neon accents**, inspired by modern racing aesthetics.

### 3.1 Start Screen

The start screen is the first thing the player sees upon loading the game. It features:

- **Game Title** – "Car Racing Game" displayed prominently in large, bold text with a neon glow effect.
- **Instructions Panel** – A section explaining the keyboard controls and basic game rules so new players can quickly understand how to play.
- **Difficulty Selector** – Three radio button options allowing the player to choose between:
  - **Easy** – Slower obstacles, less aggressive AI, longer reaction window.
  - **Medium** – Balanced speed and AI intelligence (default selection).
  - **Hard** – Fast obstacles, highly responsive AI, shorter timer.
- **Start Button** – A large, visually prominent button that initiates the race when clicked.

The start screen uses a **dark background** with a gradient effect. The title and interactive elements feature **neon cyan/green accents** that give the interface a sleek, modern gaming feel.

### 3.2 Game Screen

The game screen is the core of the application and contains the following elements:

- **Racing Track** – A centrally positioned vertical track divided into **3 lanes** with animated dashed road markings that scroll downward to create the illusion of forward movement. The track has visible lane dividers and is bordered by **grass/shoulder areas** on both sides.
- **Player's Car (Blue)** – Positioned in the lower portion of the track. Drawn entirely with CSS, the player's car is rendered in **blue tones** with visible body, roof, windows, and wheels. It moves smoothly between lanes with easing transitions.
- **Computer's Car (Red)** – Positioned slightly above the player's car. Drawn in **red tones** using the same CSS technique but with a distinct color scheme so both cars are immediately distinguishable.
- **Obstacles** – Rectangular elements styled to look like vehicles or barriers that spawn at the top of the track and scroll downward. They are randomly assigned to one of the three lanes.
- **HUD (Heads-Up Display)** – An overlay showing real-time game information:
  - Player score and computer score
  - Race timer (countdown)
  - Current speed indicator
  - Progress bar showing how far each car has traveled toward the finish
  - Current difficulty label
- **Pause Indicator** – When the game is paused, an overlay appears with "PAUSED" text and a prompt to press Space or Escape to resume.
- **Control Buttons** – On-screen buttons for pause functionality (supplementing keyboard controls).

### 3.3 Game Over Screen

When the race ends (either by timer expiry or player crash), a **semi-transparent overlay** appears on top of the game screen showing:

- **Result Header** – Displays either "🏆 You Win!" or "💥 You Lose!" in large text.
- **Final Scores** – A side-by-side comparison of the player's final score and the computer's final score.
- **Winner Declaration** – A clear statement of who won the race and why (higher score, crash, etc.).
- **High Score** – If the player set a new personal best, it is highlighted.
- **Play Again Button** – A button that resets the game and returns to the start screen.

### 3.4 Color Scheme and Visual Design

| Element | Color/Style |
|---|---|
| Background | Dark gradient (#0a0a0a to #1a1a2e) |
| Track surface | Dark asphalt gray (#333 to #444) |
| Lane markings | White/Yellow dashed lines, animated |
| Player car | Blue tones (#2196F3, #1565C0) |
| Computer car | Red tones (#f44336, #c62828) |
| UI accents | Neon cyan (#00e5ff) and green (#00e676) |
| Text | White with subtle text-shadow glow |
| Buttons | Gradient backgrounds with hover glow effects |
| Grass/shoulders | Green tones (#2d5a2d) |

### 3.5 Layout Principles

- The game is **centered on the screen** both horizontally and vertically.
- The layout uses **Flexbox** for alignment and responsive stacking.
- **Media queries** ensure the game adapts to smaller screens by adjusting track width and element sizes.
- The track maintains a **fixed aspect ratio** to ensure consistent gameplay across different viewport sizes.

---

## 4. Technology Used

### 4.1 HTML5

HTML5 provides the **structural foundation** of the entire game. It is used to define:

- **Semantic containers** for the three game screens (start screen, game screen, game over screen), implemented as `<div>` sections that are shown or hidden based on the current game state.
- **Game area elements** including the track container, lane dividers, car elements, and obstacle containers.
- **HUD components** such as score displays (`<span>` elements updated in real-time), timer display, speed indicator, and progress bar.
- **Interactive elements** including buttons (`<button>`) for starting the game, pausing, and replaying, as well as radio button inputs (`<input type="radio">`) for difficulty selection.
- **Overlay screens** for the countdown sequence, pause screen, and game-over results.
- **Text content** including game instructions, control descriptions, and labels.

No external resources or CDN links are required. The HTML file links only to the local `style.css` and `script.js` files.

### 4.2 CSS3

CSS3 handles all visual presentation, animations, and responsive behavior:

- **Car Illustrations** – Both the player and computer cars are drawn entirely with CSS. This involves `border-radius` for rounded car bodies, `background` gradients for color and shading, `::before` and `::after` pseudo-elements for car details like roofs, windshields, and wheels, and `box-shadow` for depth and glow effects. No images or SVGs are used.
- **Animations (`@keyframes`)** – Multiple CSS animations bring the game to life:
  - **Road scrolling** – `background-position` animation creates the illusion of the road moving.
  - **Countdown animation** – Scale and opacity transitions for the 3-2-1-GO sequence.
  - **Collision shake** – A brief shake animation when a car collides with an obstacle.
  - **Pulse effects** – Buttons and score displays pulse to draw attention.
- **Flexbox Layout** – Used throughout for centering content, aligning HUD elements, and creating responsive column/row layouts.
- **Responsive Design** – Media queries adjust the track width, font sizes, and element spacing for tablet and mobile viewports.
- **Visual Effects** – Gradient backgrounds, neon `box-shadow` glows, smooth `transition` properties for hover states, and `transform` for interactive feedback.

### 4.3 JavaScript (ES6+)

JavaScript powers all game logic, interactivity, and dynamic behavior:

- **Game Loop** – The core game loop runs using `requestAnimationFrame()`, which synchronizes updates with the browser's refresh rate (typically 60 FPS) for smooth animation. Each frame updates car positions, obstacle positions, collision checks, score calculations, and AI decisions.
- **DOM Manipulation** – JavaScript dynamically creates and removes obstacle elements, updates score/timer/speed displays in real-time, toggles screen visibility, and manages CSS classes for animation triggers.
- **Keyboard Event Handling** – `keydown` and `keyup` listeners track which keys are currently pressed, enabling smooth and continuous car movement. `Event.preventDefault()` is used on arrow keys to prevent page scrolling.
- **Timers** – `setInterval()` manages the race countdown timer and obstacle spawn intervals. `setTimeout()` is used for the pre-race countdown sequence.
- **Collision Detection** – An AABB (Axis-Aligned Bounding Box) algorithm checks for overlaps between car bounding rectangles and obstacle bounding rectangles every frame.
- **AI Opponent Logic** – The computer car's behavior is governed by a decision-making system that scans ahead for obstacles, evaluates safe lanes, executes smooth lane changes, and adjusts speed — all parameterized by the selected difficulty level.
- **Local Storage** – The `localStorage` API stores and retrieves the player's all-time high score, persisting it across browser sessions.
- **Web Audio API** – Sound effects (engine hum, collision impact, countdown beeps, victory/defeat jingles) are generated programmatically using `OscillatorNode` and `GainNode` — no external audio files are needed.

---

## 5. Implementation

This section provides a detailed look at how each component of the game is implemented.

### 5.1 HTML Structure

The HTML document is organized into three main screen sections, only one of which is visible at any given time:

#### Start Screen
```html
<div id="startScreen">
    <!-- Game title with emoji -->
    <!-- Instructions panel with control descriptions -->
    <!-- Difficulty radio buttons: Easy, Medium, Hard -->
    <!-- Start Race button -->
</div>
```
The start screen contains a title header, an instructions section listing the keyboard controls in a readable format, a group of radio inputs for selecting the difficulty level (with "Medium" pre-selected), and a prominent start button.

#### Game Screen
```html
<div id="gameScreen">
    <!-- HUD: scores, timer, speed, progress -->
    <div id="hud">...</div>
    
    <!-- Racing track -->
    <div id="track">
        <div id="playerCar">...</div>
        <div id="computerCar">...</div>
        <!-- Obstacles are dynamically added here -->
    </div>
    
    <!-- Pause overlay -->
    <div id="pauseOverlay">PAUSED</div>
    
    <!-- Countdown overlay -->
    <div id="countdown">...</div>
</div>
```
The game screen is the most complex. It contains the HUD bar at the top (or sides) displaying real-time stats. The track `<div>` acts as the game's playing field — a relatively positioned container inside which the cars and obstacles are absolutely positioned. The player car and computer car are child elements of the track. Obstacles are dynamically created and appended to the track by JavaScript during gameplay.

#### Game Over Screen
```html
<div id="gameOverScreen">
    <!-- Result message (Win/Lose) -->
    <!-- Player score and Computer score -->
    <!-- High score display -->
    <!-- Play Again button -->
</div>
```
The game-over screen is an overlay that appears on top of the game screen, showing the final results.

#### HUD Components
The HUD (Heads-Up Display) includes:
- **Player Score** – A `<span>` element updated every frame with the player's current score.
- **Computer Score** – A `<span>` element updated every frame with the computer's current score.
- **Timer** – Shows the remaining race time in seconds.
- **Speed** – Displays the player's current speed as a numeric value.
- **Progress Bar** – A `<div>` with a dynamically adjusted `width` percentage representing race completion.

### 5.2 CSS Styling

#### Dark Gaming Theme
The game uses a dark color palette to create an immersive racing atmosphere:
```css
body {
    background: linear-gradient(135deg, #0a0a0a, #1a1a2e);
    color: #ffffff;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
```
Neon accent colors (cyan `#00e5ff` and green `#00e676`) are applied to buttons, borders, and text shadows to create a futuristic glow aesthetic.

#### CSS Car Illustrations
Each car is a `<div>` styled with multiple CSS properties to create a recognizable car shape without any images:
- The **car body** uses `border-radius` on specific corners to create a rounded vehicle shape.
- **Windows/windshield** are created using `::before` pseudo-elements with semi-transparent backgrounds.
- **Wheels** are created using `::after` pseudo-elements or additional child `<div>`s with circular `border-radius`.
- **Color differentiation**: The player's car uses blue gradients (`#2196F3` to `#1565C0`) while the computer's car uses red gradients (`#f44336` to `#c62828`).
- `box-shadow` adds depth and a subtle glow effect around each car.

#### Road Animation
The road scrolling effect is achieved by animating the `background-position` of a repeating pattern:
```css
@keyframes roadScroll {
    0% { background-position: 0 0; }
    100% { background-position: 0 100px; }
}
```
The track background uses a repeating linear gradient to draw dashed lane markings. The `animation-duration` is dynamically adjusted via JavaScript to match the current speed — faster speed means faster road animation.

#### Responsive Media Queries
Media queries ensure the game looks good on different screen sizes:
```css
@media (max-width: 768px) {
    /* Reduce track width */
    /* Scale down car sizes */
    /* Adjust font sizes */
    /* Stack HUD elements vertically */
}
```
This allows the game to be playable on tablets and smaller laptop screens, though it is primarily designed for desktop play with a keyboard.

#### Button Effects and Animations
Buttons feature gradient backgrounds, smooth hover transitions, and glow effects:
- `transition: all 0.3s ease` for smooth state changes.
- `box-shadow` with neon colors on hover.
- `transform: scale(1.05)` on hover for subtle enlargement.
- Active state `transform: scale(0.95)` for a press-down effect.

### 5.3 JavaScript Game Logic

#### Game State Management
The game's state is managed through a central JavaScript object that tracks all runtime variables:
```javascript
const gameState = {
    isRunning: false,
    isPaused: false,
    playerScore: 0,
    computerScore: 0,
    playerSpeed: 0,
    computerSpeed: 0,
    playerLane: 1,        // 0 = left, 1 = center, 2 = right
    computerLane: 1,
    timeRemaining: 60,
    obstacles: [],
    keysPressed: {},
    difficulty: 'medium',
    animationFrameId: null
};
```
This centralized state object makes it easy to check, update, and reset the game's condition at any point.

#### Configuration Constants
Game parameters are defined as configuration constants, making the game easy to tune and balance:
```javascript
const CONFIG = {
    LANE_COUNT: 3,
    OBSTACLE_SPAWN_INTERVAL: 1500,  // milliseconds
    RACE_DURATION: 60,               // seconds
    MAX_SPEED: 10,
    ACCELERATION: 0.2,
    BRAKE_FORCE: 0.3,
    DIFFICULTY_SETTINGS: {
        easy:   { aiReaction: 300, aiSpeed: 3, spawnRate: 2000 },
        medium: { aiReaction: 200, aiSpeed: 5, spawnRate: 1500 },
        hard:   { aiReaction: 100, aiSpeed: 7, spawnRate: 1000 }
    }
};
```

#### Main Game Loop
The game loop uses `requestAnimationFrame` for smooth, synchronized updates:
```javascript
function gameLoop(timestamp) {
    if (!gameState.isRunning || gameState.isPaused) return;
    
    const deltaTime = timestamp - lastTimestamp;
    lastTimestamp = timestamp;
    
    updatePlayerPosition(deltaTime);
    updateComputerAI(deltaTime);
    updateObstacles(deltaTime);
    checkCollisions();
    updateScores(deltaTime);
    updateHUD();
    
    gameState.animationFrameId = requestAnimationFrame(gameLoop);
}
```
Each frame, the loop processes player input, runs the AI decision logic, moves obstacles, checks for collisions, updates scores, and refreshes the HUD display. The `deltaTime` parameter ensures consistent game speed regardless of frame rate variations.

### 5.4 DOM Manipulation

#### Dynamic Obstacle Creation
Obstacles are created dynamically as new DOM elements:
```javascript
function spawnObstacle() {
    const obstacle = document.createElement('div');
    obstacle.classList.add('obstacle');
    
    // Randomly assign a lane
    const lane = Math.floor(Math.random() * CONFIG.LANE_COUNT);
    obstacle.style.left = getLanePosition(lane) + 'px';
    obstacle.style.top = '-80px';  // Start above the visible track
    
    obstacle.dataset.lane = lane;
    track.appendChild(obstacle);
    gameState.obstacles.push({ element: obstacle, lane: lane, y: -80 });
}
```
An interval timer calls `spawnObstacle()` at a rate determined by the difficulty setting. Obstacles that scroll past the bottom of the track are removed from both the DOM and the obstacles array to prevent memory leaks.

#### Real-Time UI Updates
The HUD is updated every frame by directly modifying `textContent` and `style` properties:
```javascript
function updateHUD() {
    document.getElementById('playerScore').textContent = gameState.playerScore;
    document.getElementById('computerScore').textContent = gameState.computerScore;
    document.getElementById('timer').textContent = gameState.timeRemaining;
    document.getElementById('speed').textContent = Math.round(gameState.playerSpeed);
    
    // Update progress bar width
    const progress = (gameState.playerScore / CONFIG.FINISH_DISTANCE) * 100;
    document.getElementById('progressBar').style.width = Math.min(progress, 100) + '%';
}
```

#### Screen Switching
Transitioning between screens is handled by toggling CSS classes or the `display` property:
```javascript
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}
```
The `.active` class sets `display: flex` (or `block`), while inactive screens have `display: none`. This approach is simple and effective for a single-page application.

### 5.5 Event Handling

#### Keyboard Input (keydown / keyup)
Continuous car movement requires tracking which keys are **currently held down**, not just individual key presses. This is achieved with a key tracking object:
```javascript
document.addEventListener('keydown', (e) => {
    gameState.keysPressed[e.key] = true;
    
    // Prevent default scrolling for arrow keys
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
    }
    
    // Toggle pause on Space or Escape
    if (e.key === ' ' || e.key === 'Escape') {
        togglePause();
    }
});

document.addEventListener('keyup', (e) => {
    gameState.keysPressed[e.key] = false;
});
```
During each frame of the game loop, the `keysPressed` object is checked to determine whether to accelerate, brake, or change lanes. This allows the player to hold down keys for continuous movement rather than requiring repeated tapping.

#### Button Click Listeners
Click event listeners are attached to interactive buttons:
```javascript
document.getElementById('startBtn').addEventListener('click', startGame);
document.getElementById('playAgainBtn').addEventListener('click', resetGame);
document.getElementById('pauseBtn').addEventListener('click', togglePause);
```

#### Initialization
The `DOMContentLoaded` event ensures the game initializes only after all HTML elements are available:
```javascript
document.addEventListener('DOMContentLoaded', () => {
    initializeGame();
    loadHighScore();
    setupEventListeners();
});
```

### 5.6 Collision Detection

#### AABB Algorithm
The game uses the **Axis-Aligned Bounding Box (AABB)** collision detection method. This algorithm checks whether two rectangles overlap by comparing their edges:
```javascript
function checkCollision(rect1, rect2) {
    return (
        rect1.left < rect2.right &&
        rect1.right > rect2.left &&
        rect1.top < rect2.bottom &&
        rect1.bottom > rect2.top
    );
}
```
Each frame, the bounding rectangles of both cars are compared against the bounding rectangles of all active obstacles. The `getBoundingClientRect()` method provides the pixel coordinates of each element.

#### Player vs Obstacles
When the **player's car** collides with an obstacle:
1. A collision sound effect plays.
2. A CSS shake/explosion animation is triggered.
3. The game state is set to "game over."
4. The game-over screen appears with a "crash" result — **instant loss**.

#### Computer vs Obstacles
When the **computer's car** collides with an obstacle:
1. The obstacle is removed.
2. The computer's score is **reduced by a penalty amount**.
3. A brief visual flash is applied to the computer's car.
4. The computer **continues racing** — it does not crash out.

This asymmetry means the player must be more careful than the computer, adding strategic depth to the gameplay.

### 5.7 AI Opponent Logic

The computer opponent is controlled by an AI system that makes decisions each frame based on the current game state.

#### Obstacle Scanning
The AI looks ahead on the track for obstacles in its current lane:
```javascript
function scanAhead(computerY, currentLane) {
    const lookAheadDistance = 200; // pixels
    return gameState.obstacles.filter(obs =>
        obs.lane === currentLane &&
        obs.y > computerY - lookAheadDistance &&
        obs.y < computerY
    );
}
```
If an obstacle is detected within the look-ahead distance, the AI initiates a lane change to avoid it.

#### Lane Changing
When the AI decides to change lanes, it selects the **safest available lane** (one without obstacles in the look-ahead zone). The lane change is executed with smooth easing rather than an instant snap:
```javascript
function moveComputerToLane(targetLane) {
    const targetX = getLanePosition(targetLane);
    const currentX = parseFloat(computerCar.style.left);
    const easing = 0.1; // Smooth movement factor
    
    computerCar.style.left = currentX + (targetX - currentX) * easing + 'px';
}
```
This easing creates a natural-looking lane change rather than an instantaneous teleport.

#### Speed Variation
The computer's speed is not constant — it varies dynamically:
- **Base speed** is determined by the difficulty level.
- **Speed boost** is applied when the computer's score is lower than the player's (it tries to catch up).
- **Speed reduction** occurs briefly after a collision (penalty slowdown).
- **Random variation** adds a small amount of randomness to make the AI feel less robotic.

#### Difficulty-Based Behavior
The difficulty setting affects several AI parameters:

| Parameter | Easy | Medium | Hard |
|---|---|---|---|
| Reaction Distance | Short (late reactions) | Medium | Long (early reactions) |
| Speed Range | 2–4 | 4–6 | 6–8 |
| Lane Change Smoothness | Slower | Medium | Faster |
| Obstacle Avoidance | Sometimes fails | Usually succeeds | Almost always succeeds |
| Catch-up Aggression | Low | Medium | High |

On **Easy**, the AI reacts late to obstacles and sometimes crashes, giving the player a comfortable advantage. On **Hard**, the AI is highly responsive and aggressive, making it a formidable opponent.

### 5.8 Score Management

#### Distance-Based Scoring
Scores are calculated based on the distance each car travels per frame:
```javascript
function updateScores(deltaTime) {
    const playerDistance = gameState.playerSpeed * deltaTime * 0.01;
    const computerDistance = gameState.computerSpeed * deltaTime * 0.01;
    
    gameState.playerScore += Math.round(playerDistance);
    gameState.computerScore += Math.round(computerDistance);
}
```
Faster speeds earn more points per second, rewarding aggressive driving while balancing the increased crash risk.

#### Real-Time Score Display
Both scores are displayed in the HUD and updated every frame, allowing the player to constantly compare their performance against the computer.

#### High Score Persistence
The player's highest ever score is stored in `localStorage`:
```javascript
function saveHighScore(score) {
    const currentHigh = localStorage.getItem('carRacingHighScore') || 0;
    if (score > currentHigh) {
        localStorage.setItem('carRacingHighScore', score);
    }
}

function loadHighScore() {
    return parseInt(localStorage.getItem('carRacingHighScore')) || 0;
}
```
The high score persists across browser sessions, so the player can track their improvement over time. It is displayed on the game-over screen after each race.

#### Score Comparison at Race End
When the race ends (timer reaches zero), the final scores are compared:
```javascript
function determineWinner() {
    if (gameState.playerCrashed) {
        return { winner: 'computer', reason: 'Player crashed!' };
    }
    if (gameState.playerScore > gameState.computerScore) {
        return { winner: 'player', reason: 'Higher score!' };
    }
    if (gameState.computerScore > gameState.playerScore) {
        return { winner: 'computer', reason: 'Computer had a higher score.' };
    }
    return { winner: 'tie', reason: 'Scores are equal!' };
}
```

---

## 6. Game Screenshots

Screenshots should be captured after running the game in a browser.

### How to Capture Screenshots

1. Open `index.html` in **Google Chrome** (recommended) or any modern browser.
2. Use one of the following methods to take screenshots:
   - **Windows Snipping Tool**: Press `Win + Shift + S` to open the snipping tool and select the area to capture.
   - **Full Page Screenshot in Chrome**: Press `Ctrl + Shift + I` to open Developer Tools, then `Ctrl + Shift + P` and type "screenshot."
   - **Print Screen**: Press `PrtSc` to capture the full screen, then paste in an image editor.

### Screenshots to Capture

| # | Screen | Description |
|---|--------|-------------|
| 1 | **Start Screen** | The welcome screen showing the game title, instructions panel, difficulty selection (Easy/Medium/Hard radio buttons), and the "Start Race" button. |
| 2 | **Countdown** | The 3-2-1-GO animated countdown sequence that plays before the race begins. |
| 3 | **Gameplay Screen** | An active race in progress showing both the player (blue) and computer (red) cars on the 3-lane track, obstacles on the road, animated road markings, and the HUD displaying scores, timer, speed, and progress. |
| 4 | **Pause Screen** | The game paused with the "PAUSED" overlay visible, showing the game state frozen in the background. |
| 5 | **Winning Screen** | The game-over screen when the player wins, showing "You Win!", final scores for both cars, and the "Play Again" button. |
| 6 | **Losing Screen** | The game-over screen when the player loses (either by crash or lower score), showing the result and final scores. |

---

## 7. Conclusion

### 7.1 Project Summary

This Car Racing Game project successfully demonstrates the creation of an interactive, feature-rich browser game using only fundamental web technologies — HTML5, CSS3, and vanilla JavaScript. The game provides an engaging player-vs-computer racing experience with multiple difficulty levels, smart AI behavior, real-time scoring, and polished visual design — all without relying on any external libraries, frameworks, or image assets.

### 7.2 Learning Outcomes

Through the development of this project, the following skills and concepts were learned and applied:

1. **HTML5 for Web Application Structure** – Gained practical experience in structuring a complex, multi-screen web application using semantic HTML elements, form inputs, and container-based layout design.

2. **CSS3 Styling and Animation** – Developed skills in advanced CSS including:
   - Creating complex illustrations (cars) purely with CSS properties
   - Implementing smooth animations using `@keyframes`
   - Building responsive layouts with Flexbox and media queries
   - Applying visual effects such as gradients, shadows, and glow effects

3. **Core JavaScript Fundamentals** – Reinforced understanding of essential JavaScript concepts:
   - Variables, constants, and data types
   - Functions (declaration, expression, arrow functions)
   - Loops (`for`, `forEach`) and iteration
   - Arrays and array methods (`filter`, `push`, `splice`)
   - Objects and object properties
   - Conditional statements (`if/else`, ternary operators)

4. **DOM Manipulation** – Learned to dynamically create, modify, and remove HTML elements using JavaScript, enabling real-time content updates without page reloads.

5. **Event-Driven Programming** – Implemented keyboard event listeners (`keydown`, `keyup`) for continuous input handling and click event listeners for button interactions, with proper use of `preventDefault()`.

6. **Game Development Concepts** – Gained foundational knowledge in:
   - **Game loop architecture** using `requestAnimationFrame()` for smooth, efficient rendering
   - **Collision detection** using the AABB (Axis-Aligned Bounding Box) algorithm
   - **AI behavior programming** with obstacle scanning, decision making, and difficulty-based parameterization
   - **Game state management** using centralized state objects

7. **Browser APIs** – Explored and utilized built-in browser APIs:
   - **Local Storage API** for persistent data (high scores)
   - **Web Audio API** for synthesized sound effects
   - **requestAnimationFrame** for optimized animation loops

8. **Problem-Solving and Debugging** – Developed debugging skills through iterative testing, using browser Developer Tools (Console, Elements inspector) to identify and fix issues related to timing, positioning, collision accuracy, and AI behavior.

### 7.3 Possible Future Improvements

The following enhancements could be made to extend the game's functionality and appeal:

| # | Improvement | Description |
|---|-------------|-------------|
| 1 | **Multiple Race Tracks** | Add different environments such as a desert highway, city streets, or a mountain road, each with unique visual themes and obstacle types. |
| 2 | **Power-Ups** | Implement collectible power-ups on the track such as speed boost, temporary shield (immunity to one collision), score multiplier, and opponent slowdown. |
| 3 | **Two-Player Mode** | Add local multiplayer support where two players can race on the same keyboard (e.g., WASD keys for Player 2). |
| 4 | **Mobile Touch Controls** | Implement on-screen touch buttons and swipe gestures for mobile and tablet gameplay. |
| 5 | **Advanced AI** | Develop more sophisticated AI using machine learning techniques or behavior trees for more realistic and unpredictable opponent behavior. |
| 6 | **Car Customization** | Allow players to choose from different car models and color schemes before the race. |
| 7 | **Online Leaderboard** | Integrate a backend service to store and display global high scores, enabling competition between players worldwide. |
| 8 | **More Obstacle Varieties** | Add different types of obstacles such as trucks, motorcycles, oil spills, and construction barriers, each with different sizes and behaviors. |
| 9 | **Weather Effects** | Implement dynamic weather conditions such as rain (reduced visibility and traction), night mode (limited visibility with headlights), and fog. |
| 10 | **Background Music** | Add a looping soundtrack that complements the racing atmosphere, with volume controls and mute options. |

---

*This project report was prepared by **Sushmita Singh** (Enrollment No. 0818CS241332) as part of a college assignment. The project demonstrates practical application of web development technologies in creating an interactive browser-based game.*
