import { setupCounter, resetCounter } from "./counter";

const timer = document.getElementById("timer");
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
startBtn.addEventListener('click', start);
stopBtn.addEventListener('click', stop);
resetBtn.addEventListener('click', reset);


let activeIntervalId = null; 

function start() {
    activeIntervalId = setupCounter(timer);
    timer.classList.add('start');
    startBtn.disabled = true; 
    stopBtn.disabled = false;
}

function stop() {
    clearInterval(activeIntervalId);
    timer.classList.remove('start');
    startBtn.disabled = false;
    stopBtn.disabled = true;
}

function reset() {
    resetCounter(timer);
}

