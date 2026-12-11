let minutes = 25;
let secondsLeft = minutes * 60;
let timerId = null;
let completed = 0;

const display = document.getElementById("display");
const toggleBtn = document.getElementById("toggle");
const resetBtn = document.getElementById("reset");
const sessionsEl = document.getElementById("sessions");

function render() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  display.textContent = `${m}:${s}`;
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
  toggleBtn.textContent = "Start";
}

toggleBtn.addEventListener("click", () => {
  if (timerId) {
    stopTimer();
    return;
  }
  toggleBtn.textContent = "Pause";
  timerId = setInterval(() => {
    if (secondsLeft > 0) {
      secondsLeft -= 1;
      render();
    } else {
      stopTimer();
      completed += 1;
      sessionsEl.textContent = `Completed sessions: ${completed}`;
    }
  }, 1000);
});

resetBtn.addEventListener("click", () => {
  stopTimer();
  secondsLeft = minutes * 60;
  render();
});

document.querySelectorAll(".pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    stopTimer();
    minutes = Number(btn.dataset.mins);
    secondsLeft = minutes * 60;
    render();
  });
});

render();
