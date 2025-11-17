const mario = document.querySelector(".mario");
const pipe = document.querySelector(".pipe");
const modal = document.querySelector(".modal");
const titleModal = document.querySelector(".title-modal");
const iconBtnModal = document.querySelector("#icon")
const score = document.querySelector(".score");
const scoreFinish = document.querySelector(".score-finish");

let gameLoop = null;
let counter = null;
let scoreCounter = 0;

document.addEventListener("keydown", jump);
document.addEventListener("pointerdown", jump);

function jump() {
    mario.classList.add("mario-jump");
    setTimeout(() => {
        mario.classList.remove("mario-jump");
    }, 500);
}

function startGame() {
    counter = setInterval(() => {
        scoreCounter += 1;
        score.innerHTML = String(scoreCounter).padStart(4, "0");
    }, 100);

    gameLoop = setInterval(() => {
        const pipePos = pipe.offsetLeft;
        const marioPos = +window
            .getComputedStyle(mario)
            .bottom.replace("px", "");

        if (pipePos > 0 && pipePos <= 95 && marioPos < 80) {
            stopGame(pipePos, marioPos);
        }
    }, 10);
}

function stopGame(pipePos, marioPos) {
    clearInterval(gameLoop);
    clearInterval(counter);

    pipe.classList.remove("pipe-animation");
    pipe.style.left = `${pipePos}px`;;

    mario.style.animation = "none";
    mario.style.bottom = `${marioPos}px`;
    mario.src = "assets/game-over.png";
    mario.style.width = "60px";
    mario.style.left = "24px";

    titleModal.innerHTML = "GAME OVER"

    iconBtnModal.classList.remove("bi-play-fill")
    iconBtnModal.classList.add("bi-arrow-clockwise")

    setTimeout(() => {
        scoreFinish.innerHTML =
            "SCORE: " + String(scoreCounter).padStart(4, "0");
        modal.style.display = "flex";
    }, 500);
}

function restartGame() {
    pipe.classList.remove("pipe-animation");
    
    modal.style.display = "none";
    scoreCounter = 0;
    score.innerHTML = String(scoreCounter).padStart(4, "0");

    mario.style.animation = "";
    mario.src = "assets/mario.gif";
    mario.style.bottom = "0";
    mario.style.width = "120px";
    mario.style.left = "0";

    pipe.style.left = "-80px";
    setTimeout(() => {
        pipe.style.left = "";
        pipe.classList.add("pipe-animation");
        startGame();
    }, 750);
}

window.onload = function() {
    modal.style.display = "flex";

    iconBtnModal.classList.remove("bi-arrow-clockwise");
    iconBtnModal.classList.add("bi-play-fill");

    mario.src = "assets/mario.gif";
    mario.style.width = "120px";
    
    scoreFinish.innerHTML = "CLICK TO START";
    titleModal.innerHTML = "SUPER MARIO";
};
