const display = document.getElementById("display");
const laps = document.getElementById("laps");

let startTime = 0;
let elapsedTime = 0;
let timer = null;
let running = false;
let lapCount = 1;

function updateDisplay() {
    const time = Date.now() - startTime;

    const hours = Math.floor(time / 3600000);
    const minutes = Math.floor((time % 3600000) / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = time % 1000;

    display.textContent =
        `${String(hours).padStart(2, "0")}:` +
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}.` +
        `${String(milliseconds).padStart(3, "0")}`;
}

document.getElementById("startBtn").addEventListener("click", () => {
    if (!running) {
        startTime = Date.now() - elapsedTime;
        timer = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateDisplay();
        }, 10);

        running = true;
    }
});

document.getElementById("pauseBtn").addEventListener("click", () => {
    clearInterval(timer);
    running = false;
});

document.getElementById("resetBtn").addEventListener("click", () => {
    clearInterval(timer);

    startTime = 0;
    elapsedTime = 0;
    running = false;
    lapCount = 1;

    display.textContent = "00:00:00.000";
    laps.innerHTML = "";
});

document.getElementById("lapBtn").addEventListener("click", () => {
    if (running) {
        const lap = document.createElement("li");
        lap.textContent = `Lap ${lapCount}: ${display.textContent}`;
        laps.prepend(lap);
        lapCount++;
    }
});