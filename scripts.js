// Define IIFE
const ticTacToe = (function () {
    const B = document.querySelector('#board');
    const S = document.querySelector('#status');
    const R = document.querySelector('#result');
    // set winning positions as array
    const winningCombos = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    let board = Array(9).fill('');
    let currentPlayer = 'X';
    let isPlaying = true;

    document.querySelector('#reset').onclick = () => newGame();

    // newGame sets default values and then runs the draw function
    const newGame = function () {
        board = Array(9).fill('');
        currentPlayer = 'X';
        isPlaying = true;
        R.textContent = '';
        S.textContent = `Turn: ${currentPlayer}`;
        draw();
    }

    // draw is going to take the board array and create and append a 'cell' element for each value in the array, adding the play function on click
    const draw = function () {
        B.textContent = '';

        board.forEach((val, index) => {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.textContent = val;
            cell.onclick = () => play(index, cell);
            B.appendChild(cell);
        })
    }

    const play = function (index, elem) {
        // we first check if a game is not running or the clicked square already exists in the board array, exiting if either are true
        if (!isPlaying || board[index]) {
            return;
        }

        // we set both the board array at squares index and selected squares text content to the current players symbol
        board[index] = currentPlayer;
        elem.textContent = currentPlayer;

        // we check our winning positions against our current board and see if any single combo comes back full with our current players symbol
        // setting the winning array to isWon if that is the case
        const isWon = winningCombos.find(arr => arr.every(i => board[i] === currentPlayer))

        // if we've found a winning position in play,
        if (isWon) {
            //  we spread the board and look at each element, adding the 'win' class if the elements index exists in the isWon array
            [...B.children].forEach((elem, index) => isWon.includes(index) && elem.classList.add('win') && console.log(index));

            // we set the end game information and exit
            R.textContent = `${currentPlayer} wins!`;
            S.textContent = 'Game over';
            isPlaying = false;
            return;
        }

        // we check if every index in our array has a value, and end the game if true
        if (board.every(Boolean)) {
            R.textContent = 'Draw!';
            S.textContent = 'Game over';
            isPlaying = false;
            return;
        }

        // handles next player logic
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        S.textContent = `Turn: ${currentPlayer}`
    }

    return newGame;
})();

ticTacToe();