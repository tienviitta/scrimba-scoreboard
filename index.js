const gameClockElement = document.getElementById("game-clock");
const homeScoreElement = document.getElementById("home-score");
const guestScoreElement = document.getElementById("guest-score");
const startButton = document.getElementById("start-btn");
let homeScore = 0;
let guestScore = 0;
let gameSeconds = 0;
let gameMinutes = 12; // Starting with 12 minutes
let clockInterval = null;
let isClockRunning = false;

function updateScores() {
    homeScoreElement.textContent = homeScore;
    guestScoreElement.textContent = guestScore;
}

function addPointsToHome(points) {
    homeScore += points;
    updateScores();
}

function addPointsToGuest(points) {
    guestScore += points;
    updateScores();
}

function homePlusOne() {
    addPointsToHome(1);
}

function homePlusTwo() {
    addPointsToHome(2);
}

function homePlusThree() {
    addPointsToHome(3);
}

function guestPlusOne() {
    addPointsToGuest(1);
}

function guestPlusTwo() {
    addPointsToGuest(2);
}

function guestPlusThree() {
    addPointsToGuest(3);
}

function displayClock() {
    const displayMinutes = gameMinutes.toString().padStart(2, '0');
    const displaySeconds = gameSeconds.toString().padStart(2, '0');
    gameClockElement.textContent = `${displayMinutes}:${displaySeconds}`;
}

function updateGameClock() {
    if (gameSeconds === 0 && gameMinutes === 0) {
        stopClock();
        return;
    }
    
    if (gameSeconds === 0) {
        gameMinutes--;
        gameSeconds = 59;
    } else {
        gameSeconds--;
    }
    
    displayClock();
}

function toggleClock() {
    if (isClockRunning) {
        stopClock();
        startButton.textContent = "Start";
    } else {
        startClock();
        startButton.textContent = "Pause";
    }
    isClockRunning = !isClockRunning;
}

function startClock() {
    if (!clockInterval && (gameMinutes > 0 || gameSeconds > 0)) {
        clockInterval = setInterval(updateGameClock, 1000);
    }
}

function stopClock() {
    if (clockInterval) {
        clearInterval(clockInterval);
        clockInterval = null;
    }
}

function resetScores() {
    homeScore = 0;
    guestScore = 0;
    gameMinutes = 12;
    gameSeconds = 0;
    stopClock();
    isClockRunning = false;
    startButton.textContent = "Start";
    updateScores();
    displayClock();
}

// Initialize scores and clock on page load
updateScores();
displayClock(); // Just display the initial time without counting down
