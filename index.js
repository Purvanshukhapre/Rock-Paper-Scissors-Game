let rock = document.getElementById('rock');
let paper = document.getElementById('paper');
let scissors = document.getElementById('scissors');
let resultText = document.getElementById('result');
let scoreDisplay = document.getElementById('score');
let playAgain = document.getElementById('play-again');

let score = 0;

rock.onclick = function() {
  playRound('rock');
}

paper.onclick = function() {
  playRound('paper');
}

scissors.onclick = function() {
  playRound('scissors');
}

playAgain.onclick = function() {
  showChoices();
  resultText.textContent = 'Make your move!';
  playAgain.style.display = 'none';
};

function playRound(userChoice) {
  let computerChoice = getComputerChoice();
  let result = getResult(userChoice, computerChoice);

  showResult(userChoice, computerChoice, result);
  updateScore(result);
  hideChoices();
  playAgain.style.display = 'inline-block';
}

function getComputerChoice() {
  let choices = ['rock', 'paper', 'scissors'];
  let randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

function getResult(user, computer) {
  if (user === computer) {
    return 'draw';
  }

  if (
    (user === 'rock' && computer === 'scissors') ||
    (user === 'paper' && computer === 'rock') ||
    (user === 'scissors' && computer === 'paper')
  ) {
    return 'win';
  }

  return 'lose';
}

function showResult(user, computer, result) {
  if (result === 'draw') {
    resultText.textContent = 'Draw! You both chose ' + user;
  } else if (result === 'win') {
    resultText.textContent = 'You Win! ' + user + ' beats ' + computer;
  } else {
    resultText.textContent = 'You Lose! ' + computer + ' beats ' + user;
  }
}

function updateScore(result) {
  if (result === 'win') {
    score = score + 1;
  } else if (result === 'lose') {
    score = score - 1;
  }

  scoreDisplay.textContent = score;
}

function hideChoices() {
  rock.style.display = 'none';
  paper.style.display = 'none';
  scissors.style.display = 'none';
}

function showChoices() {
  rock.style.display = 'block';
  paper.style.display = 'block';
  scissors.style.display = 'block';
}
