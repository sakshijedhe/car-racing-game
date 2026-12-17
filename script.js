/**
 * ============================================================
 *  Player vs Computer — 2D Car Racing Game
 * ============================================================
 *  Student : Sushmita Singh
 *  Enrollment : 0818CS241332
 *
 *  Concepts demonstrated:
 *    variables & constants, functions, if/else, loops, arrays,
 *    objects, DOM manipulation, addEventListener(),
 *    requestAnimationFrame(), localStorage, collision detection,
 *    basic AI opponent logic, Web Audio API sound effects.
 * ============================================================
 */

// ──────────────────────────────────────────────
// 1. CONSTANTS & CONFIGURATION
// ──────────────────────────────────────────────

/** Master configuration object — values that never change during play */
const GAME_CONFIG = {
    trackWidth: 500,                       // width of the visible road (px)
    trackHeight: window.innerHeight,       // full viewport height
    laneCount: 3,                          // left · centre · right
    carWidth: 40,
    carHeight: 80,
    obstacleWidth: 40,
    obstacleHeight: 80,
    raceDuration: 90,                      // seconds for each race
    raceDistance: 10000,                    // distance units to finish
    baseSpeed: 3,
    maxPlayerSpeed: 8,
    minPlayerSpeed: 1,

    /* Difficulty presets */
    difficulty: {
        easy: {
            computerSpeed: 2.5,
            obstacleFrequency: 2000,       // ms between spawns
            obstacleSpeed: 2,
            computerReaction: 200          // AI look‑ahead reaction (px)
        },
        medium: {
            computerSpeed: 3.5,
            obstacleFrequency: 1500,
            obstacleSpeed: 3,
            computerReaction: 150
        },
        hard: {
            computerSpeed: 5.2,
            obstacleFrequency: 1000,
            obstacleSpeed: 4,
            computerReaction: 100
        }
    }
};

/** Clear race lifecycle states */
const GAME_STATES = {
    READY: 'READY',
    COUNTDOWN: 'COUNTDOWN',
    RACING: 'RACING',
    FINISHED: 'FINISHED'
};

// ──────────────────────────────────────────────
// 2. GAME STATE (mutable — uses `let`)
// ──────────────────────────────────────────────

/** All runtime data lives here so it's easy to reset */
let gameState = {
    status: GAME_STATES.READY,
    isRunning: false,
    isPaused: false,
    isGameOver: false,

    playerScore: 0,
    computerScore: 0,
    playerDistance: 0,
    computerDistance: 0,

    playerSpeed: GAME_CONFIG.baseSpeed,
    computerSpeed: 3,

    timeRemaining: GAME_CONFIG.raceDuration,
    raceStartTime: 0,
    raceElapsedSeconds: 0,
    difficulty: 'medium',

    highScore: 0,

    animationId: null,       // requestAnimationFrame handle
    timerInterval: null,     // 1‑second countdown handle
    obstacleInterval: null,  // obstacle‑spawner handle
    countdownTimers: [],     // active countdown setTimeout handles

    obstacles: [],           // array of obstacle objects on the road
    keysPressed: {},         // which keys are held right now
    isAccelerating: false,   // on-screen accelerate button held
    isBraking: false,        // on-screen brake button held

    playerLane: 1,           // 0 = left, 1 = centre, 2 = right
    computerLane: 1,

    playerX: 0,
    playerY: 0,
    computerX: 0,
    computerY: 0,

    lanePositions: [],       // X pixel value for each lane's centre

    computerTargetX: 0,      // where the AI is steering toward
    computerSpeedVariation: 0,
    lastSpeedChange: 0       // timestamp of last AI speed tweak
};

// ──────────────────────────────────────────────
// 3. DOM ELEMENT REFERENCES (cached once)
// ──────────────────────────────────────────────

const playerCar        = document.getElementById('playerCar');
const computerCar      = document.getElementById('computerCar');
const raceTrack        = document.getElementById('raceTrack');
const road             = document.getElementById('road');
const laneMarkings     = document.querySelectorAll('.lane-marking');
const finishLine       = document.getElementById('finishLine');

const playerScoreEl        = document.getElementById('playerScore');
const computerScoreEl      = document.getElementById('computerScore');
const playerProgressEl     = document.getElementById('playerProgress');
const computerProgressEl   = document.getElementById('computerProgress');
const timerEl              = document.getElementById('timer');
const speedDisplay         = document.getElementById('speedDisplay');
const computerSpeedDisplay = document.getElementById('computerSpeedDisplay');
const highScoreEl          = document.getElementById('highScore');

const progressBar      = document.getElementById('progressBar');
const difficultyLabel  = document.getElementById('difficultyLabel');

const startBtn         = document.getElementById('startBtn');
const pauseBtn         = document.getElementById('pauseBtn');
const restartBtn       = document.getElementById('restartBtn');
const resetBtn         = document.getElementById('resetBtn');
const playAgainBtn     = document.getElementById('playAgainBtn');
const backToMenuBtn    = document.getElementById('backToMenuBtn');
const resumeBtn        = document.getElementById('resumeBtn');
const accelerateBtn    = document.getElementById('accelerateBtn');
const brakeBtn         = document.getElementById('brakeBtn');

const startScreen      = document.getElementById('startScreen');
const gameScreen       = document.getElementById('gameScreen');
const gameOverScreen   = document.getElementById('gameOverScreen');

const countdownEl      = document.getElementById('countdown');
const countdownText    = document.getElementById('countdownText');
const pauseOverlay     = document.getElementById('pauseOverlay');

const resultMessage    = document.getElementById('resultMessage');
const finalScores      = document.getElementById('finalScores');
const winnerAnnouncement = document.getElementById('winnerAnnouncement');

// ──────────────────────────────────────────────
// 4. SOUND EFFECTS  (Web Audio API — no files)
// ──────────────────────────────────────────────

/**
 * playSound() — generate a short synthesised tone.
 * Uses the Web Audio API OscillatorNode so we need
 * zero external audio files.
 *
 * @param {string} type  One of 'countdown', 'go', 'crash', 'win', 'lose'
 */
function playSound(type) {
    try {
        // Create a fresh audio context each time (short‑lived)
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode   = audioCtx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        switch (type) {
            case 'countdown':
                oscillator.type = 'sine';
                oscillator.frequency.value = 440;      // A4
                gainNode.gain.value = 0.3;
                oscillator.start();
                oscillator.stop(audioCtx.currentTime + 0.15);
                break;

            case 'go':
                oscillator.type = 'sine';
                oscillator.frequency.value = 880;      // A5
                gainNode.gain.value = 0.3;
                oscillator.start();
                oscillator.stop(audioCtx.currentTime + 0.3);
                break;

            case 'crash':
                oscillator.type = 'sawtooth';
                oscillator.frequency.value = 100;
                gainNode.gain.value = 0.4;
                oscillator.start();
                oscillator.stop(audioCtx.currentTime + 0.3);
                break;

            case 'win':
                oscillator.type = 'sine';
                oscillator.frequency.value = 523;      // C5
                gainNode.gain.value = 0.3;
                oscillator.start();
                // Step up the pitch to create a little jingle
                setTimeout(() => { oscillator.frequency.value = 659; }, 150);  // E5
                setTimeout(() => { oscillator.frequency.value = 784; }, 300);  // G5
                oscillator.stop(audioCtx.currentTime + 0.5);
                break;

            case 'lose':
                oscillator.type = 'sawtooth';
                oscillator.frequency.value = 300;
                gainNode.gain.value = 0.3;
                oscillator.start();
                setTimeout(() => { oscillator.frequency.value = 200; }, 150);
                oscillator.stop(audioCtx.currentTime + 0.4);
                break;
        }
    } catch (e) {
        // Silently ignore — audio may be blocked until user gesture
        console.warn('Audio playback skipped:', e.message);
    }
}

// ──────────────────────────────────────────────
// 5. LANE POSITION HELPERS
// ──────────────────────────────────────────────

/**
 * calculateLanePositions()
 * Work out the X pixel coordinate for the centre of each lane.
 * We leave ~60 px shoulders on each side of the track.
 */
function calculateLanePositions() {
    const shoulderWidth = 60;
    const usableWidth   = GAME_CONFIG.trackWidth - shoulderWidth * 2;  // ≈ 380
    const laneWidth     = usableWidth / GAME_CONFIG.laneCount;         // ≈ 126

    gameState.lanePositions = [];

    for (let i = 0; i < GAME_CONFIG.laneCount; i++) {
        // Centre of lane minus half a car width → left‑edge X for the car div
        const laneCenter = shoulderWidth + (i * laneWidth) + (laneWidth / 2);
        const carLeft    = laneCenter - (GAME_CONFIG.carWidth / 2);
        gameState.lanePositions.push(carLeft);
    }
}

// ──────────────────────────────────────────────
// 6. INITIALISATION
// ──────────────────────────────────────────────

/**
 * initGame()
 * Called once on DOMContentLoaded.
 * Sets up lane maths, default positions, loads saved data,
 * and wires up every event listener.
 */
function initGame() {
    // 6a. Lane calculations
    calculateLanePositions();

    // 6b. Default car positions (both on the same starting line)
    resetCarPositions();

    // 6c. Load persisted high score
    gameState.highScore = loadHighScore();
    if (highScoreEl) {
        highScoreEl.textContent = gameState.highScore;
    }

    // 6d. Attach event listeners (keyboard + buttons)
    addEventListeners();
}

// ──────────────────────────────────────────────
// 7. EVENT LISTENERS
// ──────────────────────────────────────────────

/**
 * addEventListeners()
 * Registers keyboard and button handlers.
 */
function addEventListeners() {

    // ── Keyboard: track held keys ──────────────
    document.addEventListener('keydown', function (event) {
        // Prevent the page from scrolling when arrow keys are used
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
            event.preventDefault();
            if (gameState.status !== GAME_STATES.RACING || gameState.isPaused) {
                return;
            }
            gameState.keysPressed[event.key] = true;
        }

        // Space, Escape, or P toggles pause while racing
        if (event.key === ' ' || event.key === 'Escape' || event.key === 'p' || event.key === 'P') {
            if (gameState.status === GAME_STATES.RACING) {
                pauseGame();
            }
        }
    });

    document.addEventListener('keyup', function (event) {
        gameState.keysPressed[event.key] = false;
    });

    // ── Button clicks ──────────────────────────
    if (startBtn)       startBtn.addEventListener('click', startGame);
    if (pauseBtn)       pauseBtn.addEventListener('click', pauseGame);
    if (restartBtn)     restartBtn.addEventListener('click', restartGame);
    if (resetBtn)       resetBtn.addEventListener('click', resetGame);
    if (playAgainBtn)   playAgainBtn.addEventListener('click', restartGame);
    if (backToMenuBtn)  backToMenuBtn.addEventListener('click', resetGame);

    // ── On-screen Accelerate & Brake controls ──
    bindHoldControl(accelerateBtn, 'isAccelerating', function () {
        adjustPlayerSpeed(0.1);
    });
    bindHoldControl(brakeBtn, 'isBraking', function () {
        adjustPlayerSpeed(-0.1);
    });

    window.addEventListener('blur', function () {
        gameState.keysPressed = {};
        resetSpeedControls();
    });
}

/**
 * bindHoldControl(button, stateKey, onPressStep)
 * Attaches pointer events for mouse and touch hold/release interactions.
 */
function bindHoldControl(button, stateKey, onPressStep) {
    if (!button) return;

    const startHold = function (event) {
        event.preventDefault();
        if (gameState.status !== GAME_STATES.RACING || gameState.isPaused) {
            return;
        }
        gameState[stateKey] = true;
        button.classList.add('active');

        if (typeof onPressStep === 'function') {
            onPressStep();
            updateUI();
        }
    };

    const stopHold = function (event) {
        if (event) event.preventDefault();
        gameState[stateKey] = false;
        button.classList.remove('active');
    };

    button.addEventListener('pointerdown', startHold);
    button.addEventListener('pointerup', stopHold);
    button.addEventListener('pointerleave', stopHold);
    button.addEventListener('pointercancel', stopHold);
    button.addEventListener('contextmenu', function (event) {
        event.preventDefault();
    });
}

/**
 * resetSpeedControls()
 * Clears held acceleration/brake button states and active styling.
 */
function resetSpeedControls() {
    gameState.isAccelerating = false;
    gameState.isBraking = false;
    if (accelerateBtn) accelerateBtn.classList.remove('active');
    if (brakeBtn) brakeBtn.classList.remove('active');
}

/**
 * adjustPlayerSpeed(delta)
 * Adjusts player speed by delta while clamping to configured min/max limits.
 */
function adjustPlayerSpeed(delta) {
    gameState.playerSpeed = Math.min(
        GAME_CONFIG.maxPlayerSpeed,
        Math.max(GAME_CONFIG.minPlayerSpeed, gameState.playerSpeed + delta)
    );
}

/**
 * resetCarPositions()
 * Places both Player and Computer cars on the same starting line.
 */
function resetCarPositions() {
    const startY = GAME_CONFIG.trackHeight - 150;
    gameState.playerLane = 0;    // left lane
    gameState.computerLane = 2;  // right lane

    gameState.playerX = gameState.lanePositions[0];
    gameState.playerY = startY;
    gameState.computerX = gameState.lanePositions[2];
    gameState.computerY = startY;
    gameState.computerTargetX = gameState.computerX;
    gameState.computerSpeedVariation = 0;
    gameState.lastSpeedChange = 0;

    positionCar(playerCar, gameState.playerX, gameState.playerY);
    positionCar(computerCar, gameState.computerX, gameState.computerY);
    if (finishLine) finishLine.classList.add('hidden');
}

/**
 * clearCountdown()
 * Cancels any pending countdown timers and hides the countdown overlay.
 */
function clearCountdown() {
    if (Array.isArray(gameState.countdownTimers)) {
        gameState.countdownTimers.forEach(function (id) {
            clearTimeout(id);
        });
    }
    gameState.countdownTimers = [];
    if (countdownEl) countdownEl.classList.add('hidden');
    if (countdownText) countdownText.classList.remove('go');
}

/**
 * stopAllLoops()
 * Halts animation frame, race timer, obstacle spawner, and countdown timers.
 */
function stopAllLoops() {
    clearCountdown();
    cancelAnimationFrame(gameState.animationId);
    clearInterval(gameState.timerInterval);
    clearInterval(gameState.obstacleInterval);
    gameState.animationId = null;
    gameState.timerInterval = null;
    gameState.obstacleInterval = null;
}

// ──────────────────────────────────────────────
// 8. START GAME
// ──────────────────────────────────────────────

/**
 * startGame()
 * Reads the chosen difficulty, configures speeds, switches
 * from the menu screen to the game screen, and kicks off
 * the countdown.
 */
function startGame() {
    // Prevent duplicate countdowns or racing loops
    if (gameState.status === GAME_STATES.COUNTDOWN || gameState.status === GAME_STATES.RACING) {
        return;
    }
    stopAllLoops();

    // 8a. Read difficulty from radio buttons
    const difficultyRadios = document.querySelectorAll('input[name="difficulty"]');
    let chosenDifficulty = 'medium'; // default

    difficultyRadios.forEach(function (radio) {
        if (radio.checked) {
            chosenDifficulty = radio.value;
        }
    });

    gameState.difficulty = chosenDifficulty;

    // 8b. Apply difficulty settings
    const settings = GAME_CONFIG.difficulty[chosenDifficulty];
    gameState.computerSpeed = settings.computerSpeed;

    // 8c. Switch screens
    if (startScreen)    startScreen.style.display = 'none';
    if (gameOverScreen) gameOverScreen.classList.add('hidden');
    if (gameScreen)     gameScreen.classList.remove('hidden');

    // 8d. Reset runtime values
    gameState.status           = GAME_STATES.COUNTDOWN;
    gameState.playerScore      = 0;
    gameState.computerScore    = 0;
    gameState.playerDistance   = 0;
    gameState.computerDistance = 0;
    gameState.playerSpeed      = GAME_CONFIG.baseSpeed;
    gameState.timeRemaining    = GAME_CONFIG.raceDuration;
    gameState.raceStartTime    = 0;
    gameState.raceElapsedSeconds = 0;
    gameState.isGameOver       = false;
    gameState.isRunning        = false;
    gameState.isPaused         = false;
    gameState.obstacles        = [];
    gameState.keysPressed      = {};
    resetSpeedControls();

    // 8e. Position both cars on the same starting line
    resetCarPositions();

    // 8f. Update UI with initial values
    updateUI();

    if (difficultyLabel) {
        difficultyLabel.textContent = chosenDifficulty.charAt(0).toUpperCase() + chosenDifficulty.slice(1);
    }

    // Remove old obstacles from the DOM
    clearObstacles();

    // 8g. Start countdown → then race
    showCountdown();
}

// ──────────────────────────────────────────────
// 9. COUNTDOWN SEQUENCE
// ──────────────────────────────────────────────

/**
 * setCountdownDisplay(text, isGo)
 * Updates countdown text and retriggers the pop animation cleanly.
 */
function setCountdownDisplay(text, isGo) {
    if (!countdownText) return;
    countdownText.textContent = text;
    if (isGo) {
        countdownText.classList.add('go');
    } else {
        countdownText.classList.remove('go');
    }
    countdownText.style.animation = 'none';
    void countdownText.offsetWidth;
    countdownText.style.animation = '';
}

/**
 * showCountdown()
 * Displays 3 → 2 → 1 → GO! (1 second each),
 * starts the race the moment GO! appears, then hides the overlay.
 */
function showCountdown() {
    clearCountdown();
    gameState.status = GAME_STATES.COUNTDOWN;
    gameState.isRunning = false;

    if (!countdownEl) {
        beginRace();
        return;
    }

    countdownEl.classList.remove('hidden');
    setCountdownDisplay('3', false);
    playSound('countdown');

    gameState.countdownTimers.push(setTimeout(function () {
        if (gameState.status !== GAME_STATES.COUNTDOWN) return;
        setCountdownDisplay('2', false);
        playSound('countdown');
    }, 1000));

    gameState.countdownTimers.push(setTimeout(function () {
        if (gameState.status !== GAME_STATES.COUNTDOWN) return;
        setCountdownDisplay('1', false);
        playSound('countdown');
    }, 2000));

    gameState.countdownTimers.push(setTimeout(function () {
        if (gameState.status !== GAME_STATES.COUNTDOWN) return;
        setCountdownDisplay('GO!', true);
        playSound('go');
        // Start both cars, timer, AI, and controls simultaneously when GO! appears
        beginRace();
    }, 3000));

    gameState.countdownTimers.push(setTimeout(function () {
        if (countdownEl) countdownEl.classList.add('hidden');
        if (countdownText) countdownText.classList.remove('go');
    }, 3600));
}

// ──────────────────────────────────────────────
// 10. BEGIN RACE
// ──────────────────────────────────────────────

/**
 * beginRace()
 * Transitions to RACING and starts the timer, obstacle spawner, and game loop.
 */
function beginRace() {
    // Guard against duplicate loops
    if (gameState.status === GAME_STATES.RACING) return;

    cancelAnimationFrame(gameState.animationId);
    clearInterval(gameState.timerInterval);
    clearInterval(gameState.obstacleInterval);

    gameState.status     = GAME_STATES.RACING;
    gameState.isRunning  = true;
    gameState.isPaused   = false;
    gameState.isGameOver = false;
    gameState.raceStartTime = Date.now();
    gameState.lastSpeedChange = 0;

    // ── Countdown timer (every 1 s) ───────────
    gameState.timerInterval = setInterval(function () {
        if (gameState.status !== GAME_STATES.RACING || gameState.isPaused) return;

        gameState.timeRemaining--;
        if (gameState.timeRemaining <= 0) {
            gameState.timeRemaining = 0;
            // Time is up — compare actual race progress
            if (gameState.playerDistance > gameState.computerDistance) {
                endGame('player_wins');
            } else if (gameState.computerDistance > gameState.playerDistance) {
                endGame('computer_wins');
            } else {
                endGame('tie');
            }
        }
    }, 1000);

    // ── Obstacle spawner ──────────────────────
    const freq = GAME_CONFIG.difficulty[gameState.difficulty].obstacleFrequency;
    gameState.obstacleInterval = setInterval(function () {
        if (gameState.status === GAME_STATES.RACING && !gameState.isPaused) {
            generateObstacle();
        }
    }, freq);

    // ── Game loop ─────────────────────────────
    gameState.animationId = requestAnimationFrame(gameLoop);
}

// ──────────────────────────────────────────────
// 11. MAIN GAME LOOP
// ──────────────────────────────────────────────

/**
 * gameLoop(timestamp)
 * Called ~60 times per second by requestAnimationFrame.
 * Delegates to specialist functions for movement, AI,
 * collision, scoring, and UI updates.
 *
 * @param {DOMHighResTimeStamp} timestamp — provided by rAF
 */
function gameLoop(timestamp) {
    // If the game is not racing or is paused, stop looping
    if (gameState.status !== GAME_STATES.RACING || gameState.isPaused) return;

    movePlayer();
    moveComputer(timestamp);
    moveObstacles();
    detectCollisions();
    updateScore();
    updateUI();
    checkWinCondition();

    // Schedule next frame if the game is still going
    if (!gameState.isGameOver) {
        gameState.animationId = requestAnimationFrame(gameLoop);
    }
}

// ──────────────────────────────────────────────
// 12. PLAYER MOVEMENT
// ──────────────────────────────────────────────

/**
 * movePlayer()
 * Reads gameState.keysPressed to decide direction and speed.
 * Clamps the car inside the track boundaries.
 */
function movePlayer() {
    const keys = gameState.keysPressed;
    const moveStep = 5; // pixels per frame for lateral movement

    // ── Lateral movement ──────────────────────
    if (keys['ArrowLeft']) {
        gameState.playerX -= moveStep;
    }
    if (keys['ArrowRight']) {
        gameState.playerX += moveStep;
    }

    // Clamp within road shoulders (60 px each side)
    const minX = 60 - 10;   // small tolerance so the car can hug the edge
    const maxX = GAME_CONFIG.trackWidth - 60 - GAME_CONFIG.carWidth + 10;
    if (gameState.playerX < minX) gameState.playerX = minX;
    if (gameState.playerX > maxX) gameState.playerX = maxX;

    // ── Speed control ─────────────────────────
    if (keys['ArrowUp'] || gameState.isAccelerating) {
        adjustPlayerSpeed(0.1);
    }
    if (keys['ArrowDown'] || gameState.isBraking) {
        adjustPlayerSpeed(-0.1);
    }

    // ── Distance accumulation ─────────────────
    gameState.playerDistance += gameState.playerSpeed;

    // ── Vertical position (move upward as speed increases above baseSpeed) ──
    const maxY = GAME_CONFIG.trackHeight - 150;
    const minY = Math.max(180, GAME_CONFIG.trackHeight - 320);
    const accelRatio = Math.max(
        0,
        (gameState.playerSpeed - GAME_CONFIG.baseSpeed) /
        (GAME_CONFIG.maxPlayerSpeed - GAME_CONFIG.baseSpeed)
    );
    const targetY = maxY - accelRatio * (maxY - minY);
    gameState.playerY += (targetY - gameState.playerY) * 0.15;

    // ── Apply position to DOM ─────────────────
    positionCar(playerCar, gameState.playerX, gameState.playerY);
}

// ──────────────────────────────────────────────
// 13. COMPUTER AI MOVEMENT
// ──────────────────────────────────────────────

/**
 * moveComputer(timestamp)
 * A simple but convincing AI that:
 *   • avoids obstacles ahead by switching lanes
 *   • varies speed so it doesn't feel robotic
 *   • races harder when it falls behind
 *
 * @param {number} timestamp  rAF timestamp
 */
function moveComputer(timestamp) {
    const settings = GAME_CONFIG.difficulty[gameState.difficulty];

    // ── 13a. Speed variation (every ~2 seconds) ──
    if (timestamp - gameState.lastSpeedChange > 2000) {
        // Random wobble of ±0.5
        gameState.computerSpeedVariation = (Math.random() - 0.5) * 1.0;
        gameState.lastSpeedChange = timestamp;
    }

    let currentSpeed = settings.computerSpeed + gameState.computerSpeedVariation;

    // If behind the player, push harder
    if (gameState.computerDistance < gameState.playerDistance) {
        currentSpeed += 0.4;
    } else if (gameState.computerDistance > gameState.playerDistance + 500) {
        // If well ahead, ease off a bit
        currentSpeed -= 0.2;
    }

    // Keep speed positive
    if (currentSpeed < 1) currentSpeed = 1;
    gameState.computerSpeed = currentSpeed;

    // ── 13b. Obstacle avoidance — look ahead (incoming obstacles above computer car) ─
    let targetLane = gameState.computerLane;
    const lookAheadDistance = gameState.difficulty === 'hard' ? 280
                            : gameState.difficulty === 'medium' ? 220
                            : 160;

    // Build an array of "is this lane blocked?" flags
    const laneBlocked = [false, false, false];

    for (let i = 0; i < gameState.obstacles.length; i++) {
        const obs = gameState.obstacles[i];

        // Incoming obstacles are above computerY and moving downward toward it
        if (obs.y + obs.height >= gameState.computerY - lookAheadDistance &&
            obs.y <= gameState.computerY + GAME_CONFIG.carHeight) {

            // Which lane is the obstacle in?
            for (let lane = 0; lane < GAME_CONFIG.laneCount; lane++) {
                const laneX = gameState.lanePositions[lane];
                if (Math.abs(obs.x - laneX) < GAME_CONFIG.carWidth) {
                    laneBlocked[lane] = true;
                }
            }
        }
    }

    // If the computer's current lane is blocked, pick a free one
    if (laneBlocked[gameState.computerLane]) {
        const leftLane  = gameState.computerLane - 1;
        const rightLane = gameState.computerLane + 1;

        if (leftLane >= 0 && !laneBlocked[leftLane]) {
            targetLane = leftLane;
        } else if (rightLane < GAME_CONFIG.laneCount && !laneBlocked[rightLane]) {
            targetLane = rightLane;
        } else {
            // Check any remaining lane
            const freeLane = laneBlocked.findIndex(function (blocked) { return !blocked; });
            if (freeLane !== -1) {
                targetLane = freeLane;
            } else {
                // All lanes blocked — slow down temporarily
                currentSpeed = Math.max(1, currentSpeed * 0.5);
                gameState.computerSpeed = currentSpeed;
            }
        }
    }

    // Easy difficulty: occasionally delay reaction (make "mistakes")
    if (gameState.difficulty === 'easy' && Math.random() < 0.02) {
        targetLane = gameState.computerLane;
    }

    gameState.computerLane = targetLane;
    gameState.computerTargetX = gameState.lanePositions[targetLane];

    // ── 13c. Smooth lane change (easing) ──────
    gameState.computerX += (gameState.computerTargetX - gameState.computerX) * 0.12;

    // ── 13d. Vertical visual position ─────────
    // Relative to playerY: ahead = higher up on track, behind = lower down
    const distanceDiff = gameState.computerDistance - gameState.playerDistance;
    let targetY = gameState.playerY - (distanceDiff / 15);
    if (targetY < 60) targetY = 60;
    if (targetY > GAME_CONFIG.trackHeight - 130) targetY = GAME_CONFIG.trackHeight - 130;
    gameState.computerY += (targetY - gameState.computerY) * 0.08;

    // ── 13e. Accumulate distance ──────────────
    gameState.computerDistance += currentSpeed;

    // ── 13f. Apply position to DOM ────────────
    positionCar(computerCar, gameState.computerX, gameState.computerY);
}

// ──────────────────────────────────────────────
// 14. OBSTACLE GENERATION
// ──────────────────────────────────────────────

/**
 * generateObstacle()
 * Creates a new obstacle div, picks a random lane,
 * and adds it to the track.
 */
function generateObstacle() {
    if (gameState.isPaused || gameState.isGameOver) return;

    // Choose a random lane (0, 1, or 2)
    const lane = Math.floor(Math.random() * GAME_CONFIG.laneCount);
    const x    = gameState.lanePositions[lane];

    // Pick a random colour class for variety
    const colorClasses = ['obstacle-yellow', 'obstacle-grey', 'obstacle-red', 'obstacle-green', 'obstacle-purple', 'obstacle-white'];
    const colorClass   = colorClasses[Math.floor(Math.random() * colorClasses.length)];

    // Create DOM element with inner car-body structure (for CSS styling)
    const el = document.createElement('div');
    el.classList.add('obstacle', colorClass);
    el.style.position = 'absolute';
    el.style.left     = x + 'px';
    el.style.top      = -GAME_CONFIG.obstacleHeight + 'px'; // start above viewport
    el.style.width    = GAME_CONFIG.obstacleWidth + 'px';
    el.style.height   = GAME_CONFIG.obstacleHeight + 'px';

    // Add inner car body div for CSS pseudo-element styling
    const carBody = document.createElement('div');
    carBody.classList.add('car-body');
    el.appendChild(carBody);

    raceTrack.appendChild(el);

    // Add to obstacles array
    const obstacleObj = {
        element: el,
        x: x,
        y: -GAME_CONFIG.obstacleHeight,
        lane: lane,
        speed: GAME_CONFIG.difficulty[gameState.difficulty].obstacleSpeed,
        width: GAME_CONFIG.obstacleWidth,
        height: GAME_CONFIG.obstacleHeight
    };

    gameState.obstacles.push(obstacleObj);
}

// ──────────────────────────────────────────────
// 15. OBSTACLE MOVEMENT
// ──────────────────────────────────────────────

/**
 * moveObstacles()
 * Moves every obstacle downward each frame.
 * Removes obstacles that have scrolled past the bottom.
 * Uses a reverse for‑loop so splicing doesn't skip elements.
 */
function moveObstacles() {
    // The effective obstacle speed is relative to the player's speed
    const baseObsSpeed = GAME_CONFIG.difficulty[gameState.difficulty].obstacleSpeed;

    for (let i = gameState.obstacles.length - 1; i >= 0; i--) {
        const obs = gameState.obstacles[i];

        // Move down — faster when player is faster
        obs.y += baseObsSpeed + gameState.playerSpeed * 0.5;
        obs.element.style.top = obs.y + 'px';

        // If it has scrolled past the track, remove it
        if (obs.y > GAME_CONFIG.trackHeight + 50) {
            obs.element.remove();              // remove from DOM
            gameState.obstacles.splice(i, 1);  // remove from array
        }
    }
}

// ──────────────────────────────────────────────
// 16. COLLISION DETECTION
// ──────────────────────────────────────────────

/**
 * checkOverlap(rect1, rect2)
 * Classic Axis‑Aligned Bounding Box (AABB) test.
 *
 * @param {Object} rect1  { x, y, width, height }
 * @param {Object} rect2  { x, y, width, height }
 * @returns {boolean} true if the two rectangles overlap
 */
function checkOverlap(rect1, rect2) {
    return (
        rect1.x < rect2.x + rect2.width &&
        rect1.x + rect1.width > rect2.x &&
        rect1.y < rect2.y + rect2.height &&
        rect1.y + rect1.height > rect2.y
    );
}

/**
 * detectCollisions()
 * Tests the player and computer cars against every obstacle,
 * and also checks if the two cars collide with each other.
 */
function detectCollisions() {
    // Build bounding boxes for the two cars
    const playerRect = {
        x: gameState.playerX,
        y: gameState.playerY,
        width: GAME_CONFIG.carWidth,
        height: GAME_CONFIG.carHeight
    };

    const computerRect = {
        x: gameState.computerX,
        y: gameState.computerY,
        width: GAME_CONFIG.carWidth,
        height: GAME_CONFIG.carHeight
    };

    // ── Player vs obstacles ───────────────────
    for (let i = gameState.obstacles.length - 1; i >= 0; i--) {
        const obs = gameState.obstacles[i];
        const obsRect = { x: obs.x, y: obs.y, width: obs.width, height: obs.height };

        // Player crash → game over
        if (checkOverlap(playerRect, obsRect)) {
            playerCar.classList.add('crashed');
            playSound('crash');
            endGame('player_crashed');
            return; // stop checking further
        }

        // Computer hits obstacle → crashes before finishing
        if (checkOverlap(computerRect, obsRect)) {
            computerCar.classList.add('crashed');
            playSound('crash');
            endGame('computer_crashed');
            return;
        }
    }

    // ── Player vs computer car ────────────────
    if (checkOverlap(playerRect, computerRect)) {
        playerCar.classList.add('crashed');
        playSound('crash');
        endGame('player_crashed');
    }
}

// ──────────────────────────────────────────────
// 17. SCORING
// ──────────────────────────────────────────────

/**
 * updateScore()
 * Derives scores from distance travelled.
 */
function updateScore() {
    gameState.playerScore   = Math.floor(gameState.playerDistance / 10);
    gameState.computerScore = Math.max(
        gameState.computerScore,                       // keep any manual adjustments
        Math.floor(gameState.computerDistance / 10)     // base score
    );
}

// ──────────────────────────────────────────────
// 18. UI UPDATES
// ──────────────────────────────────────────────

/**
 * updateUI()
 * Pushes every changing value into the DOM so the player
 * can see scores, time, speed, and progress.
 */
function updateUI() {
    // Scores
    if (playerScoreEl)   playerScoreEl.textContent   = gameState.playerScore;
    if (computerScoreEl) computerScoreEl.textContent  = gameState.computerScore;

    // Timer — format as MM:SS
    if (timerEl) {
        const mins = Math.floor(gameState.timeRemaining / 60);
        const secs = gameState.timeRemaining % 60;
        timerEl.textContent = String(mins).padStart(2, '0') + ':' +
                              String(secs).padStart(2, '0');
    }

    // Speed gauges
    if (speedDisplay) {
        speedDisplay.textContent = Math.round(gameState.playerSpeed * 20) + ' km/h';
    }
    if (computerSpeedDisplay) {
        computerSpeedDisplay.textContent = Math.round(gameState.computerSpeed * 20) + ' km/h';
    }

    // High score
    if (highScoreEl) {
        highScoreEl.textContent = gameState.highScore;
    }

    // Race completion percentages
    const playerPct = Math.min(Math.round((gameState.playerDistance / GAME_CONFIG.raceDistance) * 100), 100);
    const computerPct = Math.min(Math.round((gameState.computerDistance / GAME_CONFIG.raceDistance) * 100), 100);

    if (playerProgressEl) {
        playerProgressEl.textContent = 'Player: ' + playerPct + '% completed';
    }
    if (computerProgressEl) {
        computerProgressEl.textContent = 'Computer: ' + computerPct + '% completed';
    }

    // Progress bar — based on who is furthest
    if (progressBar) {
        const maxDist = Math.max(gameState.playerDistance, gameState.computerDistance);
        const pct     = Math.min((maxDist / GAME_CONFIG.raceDistance) * 100, 100);
        progressBar.style.width = pct + '%';
    }

    // Finish line visibility as either car approaches the end of the race
    if (finishLine) {
        const leaderDist = Math.max(gameState.playerDistance, gameState.computerDistance);
        const remainingToFinish = GAME_CONFIG.raceDistance - leaderDist;
        if (remainingToFinish <= 700 && gameState.status !== GAME_STATES.READY) {
            const leaderY = gameState.playerDistance >= gameState.computerDistance
                ? gameState.playerY
                : gameState.computerY;
            const finishY = Math.max(0, leaderY - remainingToFinish * 0.6);
            finishLine.classList.remove('hidden');
            finishLine.style.top = finishY + 'px';
        } else {
            finishLine.classList.add('hidden');
        }
    }

    // Road animation speed & play state react to game state and player speed
    const isActivelyRacing = gameState.status === GAME_STATES.RACING && !gameState.isPaused;
    if (road) {
        const duration = Math.max(0.1, 1 / gameState.playerSpeed);
        road.style.animationDuration = duration + 's';
    }
    if (laneMarkings && laneMarkings.length) {
        const duration = Math.max(0.12, 1.2 / gameState.playerSpeed);
        laneMarkings.forEach(function (marking) {
            marking.style.animationDuration = duration + 's';
            marking.style.animationPlayState = isActivelyRacing ? 'running' : 'paused';
        });
    }
}

// ──────────────────────────────────────────────
// 19. WIN / LOSE CONDITION
// ──────────────────────────────────────────────

/**
 * checkWinCondition()
 * Ends the race when either racer crosses the finish line first.
 */
function checkWinCondition() {
    if (gameState.status !== GAME_STATES.RACING) return;

    const playerFinished   = gameState.playerDistance   >= GAME_CONFIG.raceDistance;
    const computerFinished = gameState.computerDistance >= GAME_CONFIG.raceDistance;

    if (playerFinished && computerFinished) {
        // Both crossed on the same frame — compare actual distance
        if (gameState.playerDistance >= gameState.computerDistance) {
            endGame('player_wins');
        } else {
            endGame('computer_wins');
        }
    } else if (playerFinished) {
        endGame('player_wins');
    } else if (computerFinished) {
        endGame('computer_wins');
    }
}

// ──────────────────────────────────────────────
// 20. END GAME
// ──────────────────────────────────────────────

/**
 * endGame(result)
 * Stops all loops & intervals, shows the results screen.
 *
 * @param {string} result  'player_wins' | 'computer_wins' | 'player_crashed' | 'computer_crashed' | 'tie'
 */
function endGame(result) {
    // Guard — don't trigger twice
    if (gameState.status === GAME_STATES.FINISHED || gameState.isGameOver) return;

    gameState.status     = GAME_STATES.FINISHED;
    gameState.isRunning  = false;
    gameState.isGameOver = true;
    gameState.keysPressed = {};
    resetSpeedControls();

    // Calculate race completion time
    if (gameState.raceStartTime > 0) {
        gameState.raceElapsedSeconds = Number(((Date.now() - gameState.raceStartTime) / 1000).toFixed(1));
    } else {
        gameState.raceElapsedSeconds = GAME_CONFIG.raceDuration - gameState.timeRemaining;
    }

    // Stop all timed processes
    stopAllLoops();
    updateUI();

    // ── Build result message ──────────────────
    let mainMessage = '';
    let subMessage  = '';
    let messageColor = '#fff';

    switch (result) {
        case 'player_wins':
            mainMessage  = '🏆 YOU WIN!';
            subMessage   = 'Congratulations! You completed the race first.';
            messageColor = '#4caf50';
            playSound('win');
            break;
        case 'computer_wins':
            mainMessage  = '🏁 COMPUTER WINS!';
            subMessage   = 'Better luck next time!';
            messageColor = '#f44336';
            playSound('lose');
            break;
        case 'computer_crashed':
            mainMessage  = '🏆 YOU WIN!';
            subMessage   = 'Computer crashed before reaching the finish line!';
            messageColor = '#4caf50';
            playSound('win');
            break;
        case 'player_crashed':
            mainMessage  = '💥 CRASHED! You Lose!';
            subMessage   = 'Better luck next time!';
            messageColor = '#f44336';
            break;
        case 'tie':
            mainMessage  = '🤝 It\'s a Tie!';
            subMessage   = 'Both cars reached the exact same distance!';
            messageColor = '#ffc107';
            playSound('win');
            break;
    }

    // ── Display on game‑over screen ───────────
    if (resultMessage) {
        resultMessage.textContent = mainMessage;
        resultMessage.style.color = messageColor;
    }
    if (winnerAnnouncement) {
        winnerAnnouncement.textContent = subMessage;
        winnerAnnouncement.style.color = messageColor;
    }
    if (finalScores) {
        finalScores.innerHTML =
            'Your Score: <strong>' + gameState.playerScore + '</strong><br>' +
            'Computer Score: <strong>' + gameState.computerScore + '</strong><br>' +
            'Race Time: <strong>' + gameState.raceElapsedSeconds + 's</strong>';
    }

    // Save high score if beaten
    saveHighScore();

    // Show game over screen
    if (gameOverScreen) gameOverScreen.classList.remove('hidden');
}

// ──────────────────────────────────────────────
// 21. HIGH SCORE (localStorage)
// ──────────────────────────────────────────────

/**
 * saveHighScore()
 * Persists the player's best score in localStorage.
 */
function saveHighScore() {
    if (gameState.playerScore > gameState.highScore) {
        gameState.highScore = gameState.playerScore;
        localStorage.setItem('carRacingHighScore', String(gameState.highScore));
        if (highScoreEl) highScoreEl.textContent = gameState.highScore;
    }
}

/**
 * loadHighScore()
 * Retrieves the saved high score, or returns 0.
 *
 * @returns {number}
 */
function loadHighScore() {
    const saved = localStorage.getItem('carRacingHighScore');
    return saved ? parseInt(saved, 10) : 0;
}

// ──────────────────────────────────────────────
// 22. RESTART / RESET / PAUSE
// ──────────────────────────────────────────────

/**
 * restartGame()
 * Keeps the current difficulty but resets everything else
 * and starts a new countdown.
 */
function restartGame() {
    // Stop any running timers / loops / countdowns
    stopAllLoops();

    // Remove crash styling
    playerCar.classList.remove('crashed');
    computerCar.classList.remove('crashed', 'flash');

    // Clear obstacles from DOM and array
    clearObstacles();

    // Reset state values (keep difficulty)
    gameState.status           = GAME_STATES.COUNTDOWN;
    gameState.playerScore      = 0;
    gameState.computerScore    = 0;
    gameState.playerDistance   = 0;
    gameState.computerDistance = 0;
    gameState.playerSpeed      = GAME_CONFIG.baseSpeed;
    gameState.computerSpeed    = GAME_CONFIG.difficulty[gameState.difficulty].computerSpeed;
    gameState.timeRemaining    = GAME_CONFIG.raceDuration;
    gameState.raceStartTime    = 0;
    gameState.raceElapsedSeconds = 0;
    gameState.isRunning        = false;
    gameState.isPaused         = false;
    gameState.isGameOver       = false;
    gameState.keysPressed      = {};
    resetSpeedControls();

    // Reposition both cars on the starting line
    resetCarPositions();

    // Screen management
    if (gameOverScreen)  gameOverScreen.classList.add('hidden');
    if (pauseOverlay)    pauseOverlay.classList.add('hidden');
    if (gameScreen)      gameScreen.classList.remove('hidden');

    // Update pause button label
    if (pauseBtn) pauseBtn.textContent = '⏸ Pause';

    // Update UI then start countdown
    updateUI();
    showCountdown();
}

/**
 * resetGame()
 * Full reset — clears the high score, returns to READY state on start screen.
 */
function resetGame() {
    // Stop everything
    stopAllLoops();
    clearObstacles();

    // Clear localStorage high score
    localStorage.removeItem('carRacingHighScore');
    gameState.highScore = 0;

    // Reset entire state to READY
    gameState.status      = GAME_STATES.READY;
    gameState.isRunning   = false;
    gameState.isPaused    = false;
    gameState.isGameOver  = false;
    gameState.playerScore = 0;
    gameState.computerScore = 0;
    gameState.playerDistance = 0;
    gameState.computerDistance = 0;
    gameState.playerSpeed = GAME_CONFIG.baseSpeed;
    gameState.computerSpeed = GAME_CONFIG.difficulty[gameState.difficulty].computerSpeed;
    gameState.timeRemaining = GAME_CONFIG.raceDuration;
    gameState.raceStartTime = 0;
    gameState.raceElapsedSeconds = 0;
    gameState.keysPressed = {};
    resetSpeedControls();

    // Remove crash styling and reposition cars
    playerCar.classList.remove('crashed');
    computerCar.classList.remove('crashed', 'flash');
    resetCarPositions();

    // Screens
    if (gameScreen)      gameScreen.classList.add('hidden');
    if (gameOverScreen)  gameOverScreen.classList.add('hidden');
    if (pauseOverlay)    pauseOverlay.classList.add('hidden');
    if (startScreen)     { startScreen.classList.remove('hidden'); startScreen.style.display = ''; }

    if (pauseBtn) pauseBtn.textContent = '⏸ Pause';

    updateUI();
}

/**
 * pauseGame()
 * Toggles pause on / off.
 * While paused the game loop, timer, and spawner all halt.
 */
function pauseGame() {
    if (gameState.status !== GAME_STATES.RACING) return;

    gameState.isPaused = !gameState.isPaused;

    if (gameState.isPaused) {
        // ── Pausing ───────────────────────────
        resetSpeedControls();
        cancelAnimationFrame(gameState.animationId);
        clearInterval(gameState.timerInterval);
        clearInterval(gameState.obstacleInterval);

        if (pauseOverlay) pauseOverlay.classList.remove('hidden');
        if (pauseBtn) pauseBtn.textContent = '▶ Resume';
        updateUI();
    } else {
        // ── Resuming ──────────────────────────
        if (pauseOverlay) pauseOverlay.classList.add('hidden');
        if (pauseBtn) pauseBtn.textContent = '⏸ Pause';

        // Restart the timer
        gameState.timerInterval = setInterval(function () {
            if (gameState.status !== GAME_STATES.RACING || gameState.isPaused) return;
            gameState.timeRemaining--;
            if (gameState.timeRemaining <= 0) {
                gameState.timeRemaining = 0;
                if (gameState.playerDistance > gameState.computerDistance) {
                    endGame('player_wins');
                } else if (gameState.computerDistance > gameState.playerDistance) {
                    endGame('computer_wins');
                } else {
                    endGame('tie');
                }
            }
        }, 1000);

        // Restart obstacle spawner
        const freq = GAME_CONFIG.difficulty[gameState.difficulty].obstacleFrequency;
        gameState.obstacleInterval = setInterval(function () {
            if (gameState.status === GAME_STATES.RACING && !gameState.isPaused) {
                generateObstacle();
            }
        }, freq);

        // Restart the game loop
        updateUI();
        gameState.animationId = requestAnimationFrame(gameLoop);
    }
}

// ──────────────────────────────────────────────
// 23. UTILITY FUNCTIONS
// ──────────────────────────────────────────────

/**
 * positionCar(element, x, y)
 * Sets the CSS left/top of a car element.
 *
 * @param {HTMLElement} element  The car div
 * @param {number}      x       Left offset in px
 * @param {number}      y       Top offset in px
 */
function positionCar(element, x, y) {
    if (!element) return;
    element.style.left = x + 'px';
    element.style.top  = y + 'px';
}

/**
 * clearObstacles()
 * Removes every obstacle from both the DOM and the array.
 */
function clearObstacles() {
    for (let i = gameState.obstacles.length - 1; i >= 0; i--) {
        gameState.obstacles[i].element.remove();
    }
    gameState.obstacles = [];
}

// ──────────────────────────────────────────────
// 24. BOOTSTRAP — run when the page finishes loading
// ──────────────────────────────────────────────

window.addEventListener('DOMContentLoaded', function () {
    initGame();
});
