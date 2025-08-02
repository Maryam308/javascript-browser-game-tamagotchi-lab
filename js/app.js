/*-------------------------------- Constants --------------------------------*/

/*---------------------------- Variables (state) ----------------------------*/
let state = {
  boredom: 0,
  hunger: 0,
  sleepiness: 0,
};

let timer, gameOver;

/*------------------------ Cached Element References ------------------------*/
const boredomStatEl = document.getElementById("boredom-stat");
const hungerStatEl = document.getElementById("hunger-stat");
const sleepinessStatEl = document.getElementById("sleepiness-stat");
const playBtnEl = document.getElementById("play");
const feedBtnEl = document.getElementById("feed");
const sleepBtnEl = document.getElementById("sleep");
const gameMessageEl = document.getElementById("message");
const resetBtnEl = document.getElementById("restart");

/*-------------------------------- Functions --------------------------------*/
const init = () => {
  gameOver = false;
  timer = setInterval(runGame, 2000);
  render();
};

const runGame = () => {
  updateStates();
  checkGameOver();
  render();
};
const render = () => {
  if (gameOver) {
    clearInterval(timer);
    resetBtnEl.classList.remove("hidden");
    gameMessageEl.classList.remove("hidden");
  }
  boredomStatEl.textContent = state.boredom;
  hungerStatEl.textContent = state.hunger;
  sleepinessStatEl.textContent = state.sleepiness;
};

const updateStates = () => {
  state.boredom += Math.round(Math.random() * 3);
  state.hunger += Math.round(Math.random() * 3);
  state.sleepiness += Math.round(Math.random() * 3);
};

const checkGameOver = () => {
  if (state.boredom >= 10 || state.hunger >= 10 || state.sleepiness >= 10) {
    gameOver = true;
  }
};

const actionBtnClick = (button) => {
  switch (button) {
    case "play":
      state.boredom = 0;
      break;
    case "feed":
      state.hunger = 0;
      break;
    case "sleep":
      state.sleepiness = 0;
      break;
  }
  render();
};

/*----------------------------- Event Listeners -----------------------------*/

document.addEventListener("DOMContentLoaded", init);

playBtnEl.addEventListener("click", () => {
  actionBtnClick("play");
});
feedBtnEl.addEventListener("click", () => {
  actionBtnClick("feed");
});
sleepBtnEl.addEventListener("click", () => {
  actionBtnClick("sleep");
});

resetBtnEl.addEventListener("click", () => {
  resetBtnEl.classList.add("hidden");
  gameMessageEl.classList.add("hidden");
  state = {
    boredom: 0,
    hunger: 0,
    sleepiness: 0,
  };
  init();
});
