let inputDir = { x: 0, y: 0 };

const foodsound = new Audio('mov.mp3');
const gameoversound = new Audio('gameover.mp3');
const movesound = new Audio('.mp3');
const musicsound = new Audio('.mp3');

let speed = 5;
let score = 0;
let lastPaintTime = 0;

let snackeArr = [
    { x: 13, y: 15 }
];

let food = { x: 6, y: 7 };

function main(ctime) {
    window.requestAnimationFrame(main);

    if ((ctime - lastPaintTime) / 1000 < 1 / speed) return;
    lastPaintTime = ctime;

    gameEngine();
}

function isCollide(sarr) {
    // Snake bites itself
    for (let i = 1; i < sarr.length; i++) {
        if (sarr[i].x === sarr[0].x && sarr[i].y === sarr[0].y) {
            return true;
        }
    }

    // Wall collision
    if (sarr[0].x >= 18 || sarr[0].x <= 0 || sarr[0].y >= 18 || sarr[0].y <= 0) {
        return true;
    }

    return false;
}

function gameEngine() {

    // Game Over
    if (isCollide(snackeArr)) {
        gameoversound.play();
        alert("Game Over! Press any key to restart.");

        inputDir = { x: 0, y: 0 };
        snackeArr = [{ x: 13, y: 15 }];
        score = 0;

        document.getElementById('scoreBox').innerText = "Score: " + score;

        musicsound.play();
        return;
    }

    // Snake eats food
    if (snackeArr[0].x === food.x && snackeArr[0].y === food.y) {
        foodsound.play();
        score++;

        // Update score
        document.getElementById('scoreBox').innerText = "Score: " + score;

        snackeArr.unshift({
            x: snackeArr[0].x + inputDir.x,
            y: snackeArr[0].y + inputDir.y
        });

        let a = 2;
        let b = 16;

        food = {
            x: Math.round(a + (b - a) * Math.random()),
            y: Math.round(a + (b - a) * Math.random())
        };
    }

    // Snake movement
    for (let i = snackeArr.length - 2; i >= 0; i--) {
        snackeArr[i + 1] = { ...snackeArr[i] };
    }

    snackeArr[0].x += inputDir.x;
    snackeArr[0].y += inputDir.y;

    // Display board
    board.innerHTML = "";

    // Snake
    snackeArr.forEach((e, index) => {
        let snakeElement = document.createElement('div');
        snakeElement.style.gridRowStart = e.y;
        snakeElement.style.gridColumnStart = e.x;

        if (index === 0) {
            snakeElement.classList.add('head');
        } else {
            snakeElement.classList.add('snack');
        }

        board.appendChild(snakeElement);
    });

    // Food
    let foodElement = document.createElement('div');
    foodElement.style.gridRowStart = food.y;
    foodElement.style.gridColumnStart = food.x;
    foodElement.classList.add('food');
    board.appendChild(foodElement);
}

window.requestAnimationFrame(main);

// Keyboard movement
window.addEventListener('keydown', e => {
    movesound.play();

    switch (e.key) {
        case "ArrowUp":
            inputDir = { x: 0, y: -1 };
            break;

        case "ArrowDown":
            inputDir = { x: 0, y: 1 };
            break;

        case "ArrowLeft":
            inputDir = { x: -1, y: 0 };
            break;

        case "ArrowRight":
            inputDir = { x: 1, y: 0 };
            break;
    }
});

// Mobile controls
document.querySelector('.up').addEventListener('click', () => {
    inputDir = { x: 0, y: -1 };
    movesound.play();
});

document.querySelector('.down').addEventListener('click', () => {
    inputDir = { x: 0, y: 1 };
    movesound.play();
});

document.querySelector('.left').addEventListener('click', () => {
    inputDir = { x: -1, y: 0 };
    movesound.play();
});

document.querySelector('.right').addEventListener('click', () => {
    inputDir = { x: 1, y: 0 };
    movesound.play();
});
