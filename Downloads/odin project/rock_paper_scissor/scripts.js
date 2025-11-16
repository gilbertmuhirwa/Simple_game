// -----------------------------
// GLOBAL VARIABLES
// -----------------------------
let humanScore = 0;
let computerScore = 0;
let currentRound = 0;
const maxRounds = 5;

// DOM ELEMENTS
const humanScoreEl = document.getElementById("human-score");
const computerScoreEl = document.getElementById("computer-score");
const roundResultEl = document.getElementById("round-result");
const roundCountEl = document.getElementById("round-count");

const choiceButtons = document.querySelectorAll(".choice-btn");
const resetButton = document.getElementById("reset-game");


// -----------------------------
// COMPUTER CHOICE
// -----------------------------
function getComputerChoice() {
  const random = Math.random();
  if (random < 0.33) return "rock";
  if (random < 0.66) return "paper";
  return "scissors";
}


// -----------------------------
// PLAY A SINGLE ROUND
// -----------------------------
function playRound(humanChoice, computerChoice) {
  const player = humanChoice.toLowerCase();
  const computer = computerChoice.toLowerCase();

  console.log(`Round ${currentRound}: You chose ${player}, computer chose ${computer}`);

  if (player === computer) {
    roundResultEl.textContent = `It's a tie! You both chose ${player}.`;
    roundResultEl.className = "round-result tie";
    return "tie";
  }

  const humanWins =
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper");

  if (humanWins) {
    humanScore++;
    roundResultEl.textContent = `You win! ${player} beats ${computer}.`;
    roundResultEl.className = "round-result win";
    return "win";
  } else {
    computerScore++;
    roundResultEl.textContent = `You lose! ${computer} beats ${player}.`;
    roundResultEl.className = "round-result lose";
    return "lose";
  }
}


// -----------------------------
// UPDATE SCOREBOARD UI
// -----------------------------
function updateUI() {
  humanScoreEl.textContent = humanScore;
  computerScoreEl.textContent = computerScore;
  roundCountEl.textContent = `Round: ${currentRound} / ${maxRounds}`;
}


// -----------------------------
// END GAME MESSAGE
// -----------------------------
function endGame() {
  choiceButtons.forEach(btn => btn.disabled = true);

  if (humanScore > computerScore) {
    roundResultEl.textContent = "🎉 You win the game!";
    roundResultEl.className = "round-result win";
  } else if (computerScore > humanScore) {
    roundResultEl.textContent = "😢 Computer wins the game!";
    roundResultEl.className = "round-result lose";
  } else {
    roundResultEl.textContent = "It's a tie game!";
    roundResultEl.className = "round-result tie";
  }

  console.log("Final Score:");
  console.log("Human:", humanScore);
  console.log("Computer:", computerScore);
}


// -----------------------------
// HANDLE BUTTON CLICK (PLAYER CHOICE)
// -----------------------------
function handleChoice(e) {
  if (currentRound >= maxRounds) return;

  currentRound++;

  const humanChoice = e.currentTarget.dataset.choice;
  const computerChoice = getComputerChoice();

  playRound(humanChoice, computerChoice);
  updateUI();

  if (currentRound === maxRounds) {
    endGame();
  }
}


// -----------------------------
// RESET GAME
// -----------------------------
function resetGame() {
  humanScore = 0;
  computerScore = 0;
  currentRound = 0;

  roundResultEl.textContent = "Make your choice to start the round.";
  roundResultEl.className = "round-result";
  updateUI();

  choiceButtons.forEach(btn => btn.disabled = false);
}


// -----------------------------
// EVENT LISTENERS
// -----------------------------
choiceButtons.forEach(button => {
  button.addEventListener("click", handleChoice);
});

resetButton.addEventListener("click", resetGame);

updateUI();
