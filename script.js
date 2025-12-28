const menu = document.getElementById("menu");
const startBtn = document.getElementById("startBtn");
const game = document.getElementById("game");
const monkey = document.getElementById("monkey");
const shadow = document.getElementById("shadow");
const obstacle = document.getElementById("obstacle");
const scoreEl = document.getElementById("score");
const gameOver = document.getElementById("gameOver");

const jumpPowerInput = document.getElementById("jumpPower");
const soundToggle = document.getElementById("soundToggle");

let gravity = 0.7;
let velocityY = 0;
let isJumping = false;
let score = 0;
let obstacleX = 900;
let speed = 6;

startBtn.onclick = () => {
    menu.style.display = "none";
    game.style.display = "block";
    score = 0;
    scoreEl.textContent = score;
    requestAnimationFrame(gameLoop);
};

document.addEventListener("keydown", e => { if(e.code === "Space") jump(); });
game.addEventListener("click", jump);

function jump() {
    if (isJumping) return;
    velocityY = jumpPowerInput.value;
    isJumping = true;
}

function gameLoop() {
    // فيزياء القفز
    velocityY -= gravity;
    let bottom = parseFloat(getComputedStyle(monkey).bottom);
    bottom += velocityY;

    if(bottom <= 70){
        bottom = 70;
        velocityY = 0;
        isJumping = false;
    }
    monkey.style.bottom = bottom + "px";

    // ظل القرد واقعي
    let scale = 1 - (bottom-70)/200;
    shadow.style.transform = `scale(${scale})`;
    shadow.style.opacity = scale;

    // تحريك الحاجز
    obstacleX -= speed;
    if(obstacleX < -60){
        obstacleX = 900;
        score++;
        scoreEl.textContent = score;
        speed += 0.15;
    }
    obstacle.style.right = obstacleX + "px";

    // تصادم
    const m = monkey.getBoundingClientRect();
    const o = obstacle.getBoundingClientRect();

    if(m.right>o.left && m.left<o.right && m.bottom>o.top+10){
        endGame();
        return;
    }

    requestAnimationFrame(gameLoop);
}

function endGame(){
    gameOver.style.display = "flex";
}
function restart(){
    obstacleX = 900;
    speed = 6;
    score = 0;
    scoreEl.textContent = score;
    gameOver.style.display = "none";
    requestAnimationFrame(gameLoop);
}