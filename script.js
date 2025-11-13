let timeLeft = 25 * 60;
let timerId =  null;  

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  timerDisplay.textContent = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

function startTimer() {
  // if timer already running, ignore click
  if (timerId) return;

  timerId = setInterval(() => {
    timeLeft--;
    updateDisplay();

    if (timeLeft <= 0) {
      clearInterval(timerId);
      timerId = null;
      alert("Time’s up!");
    }
  }, 1000);
}

function pauseTimer() {

clearInterval(timerId);
  timerId = null;

}

function resetTimer() {
  clearInterval(timerId);
  timerId = null;
  timeLeft = 25 * 60;
  updateDisplay();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
updateDisplay();

// MODE BUTTONS
const pomodoroBtn = document.getElementById("pomodoro");
const shortBreakBtn = document.getElementById("shortBreak");
const longBreakBtn = document.getElementById("longBreak");

function setMode(minutes) {
  clearInterval(timerId); // stop any running timer
  timerId = null;         // reset the timer id
  timeLeft = minutes * 60; // change the time
  updateDisplay();        // update what’s shown
}
 
pomodoroBtn.addEventListener("click", () => setMode(25));
shortBreakBtn.addEventListener("click", () => setMode(5));
longBreakBtn.addEventListener("click", () => setMode(15));

// Highlight the active mode button
function setActiveButton(activeButton) {
  // Remove "active" class from all mode buttons
  [pomodoroBtn, shortBreakBtn, longBreakBtn].forEach(btn => {
    btn.classList.remove("active");
  });

  // Add "active" class to the clicked one
  activeButton.classList.add("active");
}

// Update the existing event listeners to also set active mode
pomodoroBtn.addEventListener("click", () => {
  setMode(25);
  setActiveButton(pomodoroBtn);
});

shortBreakBtn.addEventListener("click", () => {
  setMode(5);
  setActiveButton(shortBreakBtn);
});

longBreakBtn.addEventListener("click", () => {
  setMode(15);
  setActiveButton(longBreakBtn);
});

