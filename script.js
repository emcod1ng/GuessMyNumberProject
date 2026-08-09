'use strict';

// POSTAVITI SKOR NA 20:
let score = 20;
// POSTAVITI highScore NA 0:
let highScore = 0;
// NAPRAVITI RANDOM BROJ OD 1 - 20:
let secretNumber = Math.trunc(Math.random() * 20 + 1);
// PRIKAZATI SAKRIVENI BROJ OVDE GDE JE ZNAK PITANJA: '?':
// document.querySelector('.number').textContent = secretNumber;

// FUNCTION:
const displayMessage = msg => {
  document.querySelector('.message').textContent = msg;
};

const displayScore = score => {
  document.querySelector('.score').textContent = score;
};

const displayH1 = text => {
  document.querySelector('h1').textContent = text;
};

const displayBody = color => {
  document.querySelector('body').style.backgroundColor = color;
};

const displayValue = value => {
  document.querySelector('.guess').value = value;
};

const displayWidth = width => {
  document.querySelector('.number').style.width = width;
};

const displayNumber = secret => {
  document.querySelector('.number').textContent = secret;
};
// POGODITE 'check' DUGME:
document.querySelector('.check').addEventListener('click', function () {
  // NAPRAVITI VARIJABLU:'guess' I UZETI VREDNOST IZ POLJA
  const guess = +document.querySelector('.guess').value;
  // console.log(guess);
  // AKO JE SKOR MANJI OD 1:
  if (score < 1) {
    // PRIKAZATI PORUKU:'GAME OVER!'
    displayMessage('You have lost! :(');
    // STAVITI SKOR NA 0
    score = 0;
    // PRIKAZATI SKOR NA APLIKACIJI:
    displayScore(score);
    // POSTAVITI NA h1 : GAME OVER!
    displayH1('GAME OVER!');
    // POSTAVITI POZADDINSKU BOJU : RED:
    displayBody('red');
  }
  // AKO NEMA BROJA:
  else if (!guess) {
    displayMessage('Please enter a number!');
    // AKO JE BROJ MANJI ILI JEDNAKO 0 ILI VECI OD 20
  } else if (guess < 0 || guess > 20) {
    // ISPISI PORUKU: IZABERITE BROJ OD 1-20!
    displayMessage('Please enter a number between 1 and 20!');
    // POSTAVITI guess VREDNOST NA PRAZNO: ''
    displayValue('');
    // SANJITI SKOR ZA -1
    score--;
    // PRIKAZATI GA NA APLIKACIJI:
    displayScore(score);
  }
  // TACAN BROJ:
  else if (guess === secretNumber) {
    // ISPISATI PORUKU: TACAN BROJ
    displayMessage('CORRECT NUMBER!');
    // PROMENITI POZADINSKU BOJU U: #60b347
    displayBody('#60b347');
    // POVECATI SIRINU KOD ZNAKA '?' NA '30rem'
    displayWidth('30rem');
    // PRIKAZATI SAKRIVENI BROJ
    displayNumber(secretNumber);
    // POSTAVITI PORUKU U H1: 'YOU ARE A WINNER!'
    displayH1('YOU ARE A WINNER!');
    // AKO JE SCORE > HIGHSCORE
    if (score > highScore) {
      // POSTAVITI SCORE DA JE HIGHSCORE
      highScore = score;
      // PRIKAZATI HIGHSCORE NA APP:
      document.querySelector('.highscore').textContent = highScore;
    }
    // AKO BROJ NIJE JEDNAK SAKRIVENOM BROJU:
  } else if (guess !== secretNumber) {
    // UKLONITI BROJ IZ INPUT POLJA
    displayValue('');
    // AKO JE BROJ VECI OD SAKRIVENOG BROJA:
    if (guess > secretNumber) {
      // PRIKAZATI PORUKU: 'UNESITE MANJI BROJ!'
      displayMessage('ENTER A LOWER NUMBER!');
      // UMANJITI SCORE ZA 1:
      score--;
      // PRIKAZATI SCORE NA APP:
      displayScore(score);
      // AKO NIJE (SVI OSTALI SLIUCAJEVI / ELSE)
    } else {
      // PRIKAZATI PORUKU: 'UNESITE VECI BROJ!'
      displayMessage('ENTER A HIGHER NUMBER!');
      // UMANJITI SCORE ZA 1:
      score--;
      // PRIKAZATI SCORE NA APP:
      displayScore(score);
    }
  }
});

document.querySelector('.again').addEventListener('click', function () {
  // POSTAVITI 'score' NA: 20
  score = 20;

  // PRIKAZATI "score" NA UI: APIKACIJI
  displayScore(score);

  // NAPRAVITI PONOVO RANDOM BROJ: 1-20
  secretNumber = Math.trunc(Math.random() * 20 + 1);
  console.log(secretNumber);

  // SAKRITI ZAMISLJENI BROJ SA:  '?'
  displayNumber('?');

  // VRATITI POZADINSKU BOJU: #222
  displayBody('#222');

  // VRATITI SIRINU ELEMENTA GDE JE ZNAK:'?' NA '15rem'
  displayWidth('15rem');

  // VRATITI VRATITI PORUKU: 'Start guessing...'
  displayMessage('Guess My Number!');

  // DA UKLONIMO BROJ IZ INPUT POLJA:
  displayValue('');

  // VRATITI PORUKU U H1: 'Guess My Number!'
  displayH1('Guess My Number!');

  // VRATITI PORUKU NA: 'Start guessing...'
  displayMessage('Start guessing...');
});
