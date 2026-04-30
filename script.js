const randomNumber = createRandomNumber();
const submit = document.querySelector('#subt');
const userInput = document.querySelector('#guessField');
const guessSlot = document.querySelector('#guessList');
const remaining = document.querySelector('#remaining');
const lowOrHi = document.querySelector('#hint');
const startOver = document.querySelector('.resultParas');

const p = document.createElement('button');
p.className = 'new-game';
p.textContent = 'Start new game';

let prevGuess = [];
let numGuess = 1;
const maxGuesses = 10;
let playGame = true;
let currentRandomNumber = randomNumber;

submit.addEventListener('click', function (e) {
  e.preventDefault();
  if (!playGame) return;
  const guess = parseInt(userInput.value, 10);
  validateGuess(guess);
});

function validateGuess(guess) {
  if (isNaN(guess)) {
    alert('Please enter a valid number.');
    return;
  }
  if (guess < 1) {
    alert('Please enter a number more than 1.');
    return;
  }
  if (guess > 100) {
    alert('Please enter a number less than 100.');
    return;
  }

  prevGuess.push(guess);
  displayGuess(guess);

  if (guess === currentRandomNumber) {
    displayMessage('You guessed it right!');
    endGame();
    return;
  }

  if (numGuess > maxGuesses) {
    displayMessage(`Game Over. Random number was ${currentRandomNumber}.`);
    endGame();
    return;
  }

  checkGuess(guess);
}

function checkGuess(guess) {
  if (guess < currentRandomNumber) {
    displayMessage('Number is too low.');
  } else {
    displayMessage('Number is too high.');
  }
}

function displayGuess(guess) {
  userInput.value = '';
  guessSlot.innerHTML += `${guess}, `;
  remaining.textContent = `${maxGuesses - numGuess}`;
  numGuess += 1;
}

function displayMessage(message) {
  lowOrHi.textContent = message;
}

function endGame() {
  userInput.value = '';
  userInput.setAttribute('disabled', '');
  submit.setAttribute('disabled', '');
  if (!startOver.contains(p)) {
    startOver.appendChild(p);
  }
  playGame = false;
  p.addEventListener('click', newGame);
}

function newGame() {
  currentRandomNumber = createRandomNumber();
  prevGuess = [];
  numGuess = 1;
  guessSlot.textContent = '';
  remaining.textContent = `${maxGuesses}`;
  userInput.removeAttribute('disabled');
  submit.removeAttribute('disabled');
  lowOrHi.textContent = 'Make your first guess.';
  if (startOver.contains(p)) {
    startOver.removeChild(p);
  }
  playGame = true;
}

function createRandomNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

