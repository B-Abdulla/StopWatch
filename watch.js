const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

const startBtn = document.querySelector("#startBtn");
const stopBtn = document.querySelector("#stopBtn");
const resetBtn = document.querySelector("#resetBtn");

let timer = null;

function startTimer() {
  if (timer) return;
  timer = setInterval(updateTime, 1000);
}

function updateTime() {
  let sec = parseInt(seconds.innerText);
  let min = parseInt(minutes.innerText);
  let hr = parseInt(hours.innerText);
  sec++;
  if (sec === 60) {
    sec = 0;
    min++;
    if (min === 60) {
      min = 0;
      hr++;
    }
  }
  seconds.innerText = sec.toString().padStart(2, "0");
  minutes.innerText = min.toString().padStart(2, "0");
  hours.innerText = hr.toString().padStart(2, "0");
}
function stopTimer() {
  clearInterval(timer);
  timer = null;
}
function resetTimer() {
  hours.innerText = "00";
  minutes.innerText = "00";
  seconds.innerText = "00";
}
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
