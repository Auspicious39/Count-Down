let timerDisplay = document.getElementById("timer");
let startBtn = document.getElementById("start");
let stopBtn = document.getElementById("stop");
let resetBtn = document.getElementById("reset");
let setBtn = document.getElementById("setBtn");
let setHoursInput = document.getElementById("setHours")
let setMinutesInput = document.getElementById("setMinutes");


let timer;
let hours = 0;
let minutes = 0;
let seconds = 0;
let isRunning = false;

function updateDisplay() {
  timerDisplay.textContent =
    `${hours.toString().padStart(2, '0')}:
    ${minutes.toString().padStart(2, '0')}:
    ${seconds.toString().padStart(2, '0')}`
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      if (seconds === 0) {
        if (minutes === 0) {
          if (hours === 0) {
            clearInterval(timer);
            isRunning = false;
            alert("⏰ Time's up!");
            return;
          } else {
            hours--;
            minutes = 59;
            seconds = 59;
          }
        } else {
          minutes--;
          seconds = 59;
        }
        } else { 
          seconds--; }
        updateDisplay();
      }, 20);
  }
}

function stopTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  hours = parseInt(setHoursInput.value) || 0;
  minutes = parseInt(setMinutesInput.value) || 0;
  seconds = 0;
  updateDisplay();
}

function setTimer() {
  hours = parseInt(setHoursInput.value) || 0;
  minutes = parseInt(setMinutesInput.value) || 59;
  seconds = 0;
  updateDisplay();
}


startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
setBtn.addEventListener("click", setTimer);

updateDisplay();
