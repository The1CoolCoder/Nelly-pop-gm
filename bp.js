const startScreen = document.getElementById("start-screen");
const endScreen = document.getElementById("end-screen");
const startBtn = document.getElementById("start-btn");
const balloonContainer = document.getElementById("balloon-container");
const scoreboard = document.getElementById("scoreboard");
const timeDisplay = document.getElementById("time");
const scoreDisplay = document.getElementById("score");
const finalScore = document.getElementById("final-score");
const cursor = document.querySelector(".inner-cursor");
const clickSound = new Audio("audio/soundreality-pop-423717.mp3");

let gameInterval;
let timeInterval;
let timeLeft = 30;
let score = 0;
let gameRunning = false;

// Phones only allow sound after a tap, so play and pause it once on Start
function unlockSound() {
    clickSound.play().then(() => {
        clickSound.pause();
        clickSound.currentTime = 0;
    }).catch(() => {});
}

function playSound() {
    clickSound.currentTime = 0;
    clickSound.play().catch(() => {});
}

function createBalloon() {
    if (!gameRunning) return;

    const balloon = document.createElement("img");
    balloon.classList.add("balloon");
    balloon.src = "Images/Kur.png";
    balloon.alt = "Kur";
    balloon.draggable = false;

    const duration = Math.random() * 3 + 4;
    balloon.style.animationDuration = duration + "s";

    // pointerdown reacts the moment a finger or mouse button goes down
    balloon.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (!gameRunning) return;
        balloon.remove();
        score++;
        scoreDisplay.textContent = score;
    });

    // Plays when a balloon escapes
    balloon.addEventListener("animationend", () => {
        balloon.remove();
        if (gameRunning) playSound();
    });

    balloonContainer.appendChild(balloon);

    // Use the real image width so balloons stay on small screens
    const balloonWidth = balloon.offsetWidth || 50;
    const maxLeft = Math.max(0, window.innerWidth - balloonWidth);
    balloon.style.left = Math.random() * maxLeft + "px";
}

function startGame() {
    if (gameRunning) return;

    unlockSound();

    timeLeft = 30;
    score = 0;
    timeDisplay.textContent = timeLeft;
    scoreDisplay.textContent = score;

    startScreen.style.display = "none";
    scoreboard.style.display = "block";
    gameRunning = true;

    gameInterval = setInterval(createBalloon, 400);
    timeInterval = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function endGame() {
    gameRunning = false;
    clearInterval(gameInterval);
    clearInterval(timeInterval);

    // Clear any balloons still on screen
    document.querySelectorAll(".balloon").forEach((b) => b.remove());

    scoreboard.style.display = "none";
    endScreen.style.display = "flex";
    finalScore.textContent = score;
}

startBtn.addEventListener("click", startGame);

// Custom cursor: follows a mouse, hidden when touching
if (cursor) {
    window.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        cursor.style.display = "";
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    });

    window.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "mouse") cursor.style.display = "none";
    });
}



/*const startScreen = document.getElementById("start-screen");
const endScreen = document.getElementById("end-screen");
const startBtn = document.getElementById("start-btn");
const balloonContainer = document.getElementById("balloon-container");
const scoreboard = document.getElementById("scoreboard");
const timeDisplay =  document.getElementById("time");
const scoreDisplay = document.getElementById("score");
const finalScore= document.getElementById("final-score");
const balloon = document.createElement("div");
const clickSound = new Audio('audio/bll.mp3');

let gameInterval;
let timeInterval;
let timeLeft = 30;
let score = 0;
let gameRunning = false;

function createBalloon(){
    if(!gameRunning) return;
    const balloon = document.createElement("img");
    balloon.classList.add("balloon");
    //balloon.textContent = "🎈";
    balloon.src = "Images/crobat.gif";
    balloon.alt = "Jellyfish";

    balloon.style.left = Math.random() * (window.innerWidth - 50) + "px";
    const duration = Math.random() * 3+4;
    balloon.style.animationDuration = duration +  "s";
    balloon.addEventListener("click",() => {
        balloon.remove();
        score++;
        scoreDisplay.textContent = score;
    });
    balloon.addEventListener("animationend",()=>{
        balloon.remove();
        clickSound.currentTime = 0;
        clickSound.play();

    });
    balloonContainer.appendChild(balloon);
}

function startGame(){
    startScreen.style.display = " none";
    scoreboard.style.display = "block";
    gameRunning = true;
    gameInterval = setInterval(createBalloon, 400); 
    timeInterval = setInterval(()=>{
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if(timeLeft <= 0){
            endGame();
        }
    }, 1000);
}

function endGame(){
    gameRunning = false;
    clearInterval(gameInterval);
    clearInterval(timeInterval);

    scoreboard.style.display="none";
    endScreen.style.display = "flex";
    finalScore.textContent = score;
}

startBtn.addEventListener("click", startGame);


const cursor = document.querySelector(".inner-cursor");

window.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});*/