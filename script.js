const gameBoard = document.getElementById('game-board');
const resetButton = document.getElementById('restart-button');

const icons = ["🍎", "🍌", "🍇", "🍒", "🍍", "🥑", "🍓", "🍉"];
let cards = [...icons, ...icons]; // Duplicate icons for pairs

// Shuffle cards
function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// Render cards on the game board
function createBoard() {
    gameBoard.innerHTML = ''; // Clear previous board

    shuffle(cards).forEach(icon => {
        const card = document.createElement('div'); // Dynamically creates a div element
        card.classList.add('card'); // Adds the 'card' class to the div
        card.textContent = icon; // Sets the text content of the div to the icon
        card.dataset.icon = icon; // Store icon in data attribute
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
}

createBoard();

// Flip card logic
let flippedCards = []; // Store flipped cards
let lockBoard = false; // Lock the board during checks

function flipCard() {
    if (lockBoard || this.classList.contains('flipped')) return;

    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        checkForMatch();
    }
}

// Check for match logic & score tracking
let attempts = 0;
const scoreDisplay = document.createElement('p');
document.body.insertBefore(scoreDisplay, gameBoard);

function updateScore() {
    scoreDisplay.textContent = `Attempts: ${attempts}`;
}

updateScore();

function checkForMatch() {
    const [card1, card2] = flippedCards;
    attempts++;
    updateScore();

    if (card1.dataset.icon === card2.dataset.icon) {
        flippedCards = [];
        checkWin();
    } else {
        lockBoard = true;
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            lockBoard = false;
        }, 1000);
    }
}

// Reset game logic
resetButton.addEventListener('click', () => {
    attempts = 0;
    updateScore();
    flippedCards = [];
    lockBoard = false;
    createBoard();
});

// Check for win condition
function checkWin() {
    const allFlipped = [...document.querySelectorAll('.card')].every(card => card.classList.contains('flipped'));
    
    if (allFlipped) {
        setTimeout(() => {
            alert(`Congratulations! You won in ${attempts} attempts.`);
        }, 500);
    }
}