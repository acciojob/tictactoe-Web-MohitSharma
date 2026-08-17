let player1;
let player2;
let currentPlayer = "x";
let currentName;
let gameOver = false;

function tictactoe() {

    player1 = document.getElementById("player-1").value;
    player2 = document.getElementById("player-2").value;

    currentName = player1;

    document.getElementsByClassName("container")[0].innerHTML = `
        <h1>Tic Tac Toe</h1>

        <div class="message">
            ${currentName}, you're up
        </div>

        <table id="tabletic">
            <tr>
                <td id="1"></td>
                <td id="2"></td>
                <td id="3"></td>
            </tr>

            <tr>
                <td id="4"></td>
                <td id="5"></td>
                <td id="6"></td>
            </tr>

            <tr>
                <td id="7"></td>
                <td id="8"></td>
                <td id="9"></td>
            </tr>
        </table>
    `;

    for (let i = 1; i <= 9; i++) {
        document.getElementById(i).onclick = play;
    }
}

function play(event) {

    if (event.target.innerText !== "") {
        return;
    }

    if (gameOver) {
        return;
    }

    event.target.innerText = currentPlayer;

    if (checkWinner()) {

        document.querySelector(".message").innerText =
            `${currentName} congratulations you won!`;

        gameOver = true;
        return;
    }

    if (currentPlayer === "x") {
        currentPlayer = "o";
        currentName = player2;
    } else {
        currentPlayer = "x";
        currentName = player1;
    }

    document.querySelector(".message").innerText =
        `${currentName}, you're up`;
}

function checkWinner() {

    let cells = [];

    for (let i = 1; i <= 9; i++) {
        cells.push(document.getElementById(i).innerText);
    }

    let winningPatterns = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],

        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],

        [0, 4, 8],
        [2, 4, 6]
    ];

    for (let pattern of winningPatterns) {

        let a = pattern[0];
        let b = pattern[1];
        let c = pattern[2];

        if (
            cells[a] !== "" &&
            cells[a] === cells[b] &&
            cells[b] === cells[c]
        ) {
            return true;
        }
    }

    return false;
}