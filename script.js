const reasonsMessages = [
    "i love how you make my days so much better",
    "i love how you can easily put a smile on my face even if im sad",
    "i love how you remember kol haga 3ny and how special you make me feel i really am lucky to have you f 7yati ya basooltyy",
    "i love your eyes w the way you look at me with so much love",
    "i love the way your always trying to make me happy w i hope i can always make you as happy as you make me",
    "i love watching you sleep not in a creepy way bs cz you always look so cute and peaceful bs bkoon aayza aboosk w alaab f sha3rk",
    "i love your hair w enta lesa sa7y kda w mtbhdl btkoon 3sool awii",
    "lazm yom n2olk feh how much i love you back and shoulders mt2olsh 3ny safla bs by3gboony awii",
    "i love ad eh art7tlk bsor3a like the moment i met you w i just felt comfortable it didnt feel weird ive loved you ever since",
    "i love your smileee smm you look so cute when u smile w i hope eno dymn akoon 7d bybstk mmwah",
    "i love ad eh bt8eer aalya b7s eno im always gonna be safe with you in the future"
];

const kissesMessages = [
    "a kiss on your forehead",
    "a kiss on your right cheek",
    "two kisses on your left cheek 34n teegy t2oly el right cheek zaalan",
    "a little kiss on your nose",
    "a kiss on your hair",
    "a kiss on your lips",
    "a kiss on your hand",
    "a kiss on your shoulder",
    "two kisses one for each ear",
    "multiple kisses on your neck",
    "a kiss on both your cheeks 34n el tani myzaalsh"

];

const kissAnimation = document.querySelector(".kiss-animation");
const jars = document.querySelectorAll(".jar");

const collectionArea = document.querySelector("#saved-notes");
const collectionCount = document.querySelector("#collection-count");

// Load previously collected notes
let savedNotes = [];

try {
    savedNotes = JSON.parse(
        localStorage.getItem("ourLittleCollection") || "[]"
    );

    if (!Array.isArray(savedNotes)) {
        savedNotes = [];
    }
} catch {
    savedNotes = [];
}


// Display the collection
function renderCollection() {

    if (collectionCount) {
        collectionCount.textContent =
            savedNotes.length +
            (savedNotes.length === 1
                ? " little note collected ♡"
                : " little notes collected ♡");
    }

    if (!collectionArea) return;

    collectionArea.innerHTML = "";

    if (savedNotes.length === 0) {
        collectionArea.textContent =
            "Your collection is waiting for its first little note ♡";
        return;
    }

    savedNotes.forEach(item => {

        const entry = document.createElement("div");
        entry.classList.add("collection-entry");

        const button = document.createElement("button");
        button.classList.add("collection-note-button");
        button.textContent = item.jarTitle + " · Note " + item.number;

        const message = document.createElement("p");
        message.classList.add("collection-message");
        message.textContent = item.message;
        message.hidden = true;

        button.addEventListener("click", () => {
            message.hidden = !message.hidden;
        });

        entry.appendChild(button);
        entry.appendChild(message);

        collectionArea.appendChild(entry);
    });
}

renderCollection();


// Set up both jars
jars.forEach((jar, jarIndex) => {

        const storageKey = "lastPicked-" + jarIndex;

    const cooldown = 24 * 60 * 60 * 1000;

    let lastPickedTime = Number(
        localStorage.getItem(storageKey) || 0
    );

    let remainingTime = cooldown - (Date.now() - lastPickedTime);

    let pickedToday = remainingTime > 0;

    const usedKey = "usedNotes-" + jarIndex;

    const button = jar.querySelector(".pick-button");
    const notesContainer = jar.querySelector(".notes");
    const timer = jar.querySelector(".cooldown-timer");
    const jarTitle = jar.querySelector("h2").textContent;

    const jarMessages = jarIndex === 0
        ? reasonsMessages
        : kissesMessages;

    if (!button || !notesContainer) return;

    // Load previously collected note numbers
    let usedNotes = [];

    try {
        usedNotes = JSON.parse(
            localStorage.getItem(usedKey) || "[]"
        );

        if (!Array.isArray(usedNotes)) {
            usedNotes = [];
        }
    } catch {
        usedNotes = [];
    }

    // Keep only valid message numbers
    usedNotes = [...new Set(
        usedNotes.filter(index =>
            Number.isInteger(index) &&
            index >= 0 &&
            index < jarMessages.length
        )
    )];



    // Restart the kisses jar after all kisses
    // have been collected, on the following day.
    if (
        jarIndex === 1 &&
        usedNotes.length >= jarMessages.length &&
        !pickedToday
    ) {
        usedNotes = [];

        localStorage.setItem(
            usedKey,
            JSON.stringify(usedNotes)
        );
    }


    // Create only notes that haven't been collected
    const availableIndexes = jarMessages
        .map((_, index) => index)
        .filter(index => !usedNotes.includes(index));

    availableIndexes.forEach(index => {

        const note = document.createElement("div");
        note.classList.add("folded-note");
        note.dataset.noteIndex = index;

        notesContainer.appendChild(note);
    });


    // Set the button's starting appearance
    button.disabled = false;
    button.textContent = "Pick a note";

    if (jarIndex === 0 && availableIndexes.length === 0) {

        button.disabled = true;
        button.textContent = "All notes collected ♡";

    } else if (pickedToday) {

        button.disabled = true;
        button.textContent = "Come back tomorrow";
    }


    // PICK A NOTE

function updateCooldownDisplay() {

    if (!timer) return;

    const remaining = cooldown - (Date.now() - lastPickedTime);

    if (remaining <= 0) {
        timer.textContent = "";

        if (!(jarIndex === 0 && availableIndexes.length === 0)) {
            button.disabled = false;
            button.textContent = "Pick a note";
        }

        return;
    }

    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const minutes = Math.floor((remaining / (1000 * 60)) % 60);
    const seconds = Math.floor((remaining / 1000) % 60);

    timer.textContent =
        `Next note in ${hours}h ${minutes}m ${seconds}s`;

    button.disabled = true;
    button.textContent = "Come back soon ♡";
}

updateCooldownDisplay();

setInterval(updateCooldownDisplay, 1000);

    button.addEventListener("click", () => {

        if (button.disabled) return;

        const note = notesContainer.querySelector(".folded-note");

        if (!note) return;

        const noteIndex = Number(note.dataset.noteIndex);
        const message = jarMessages[noteIndex];

        if (!message) return;


        // Unfold the paper
        note.textContent = message;
        note.classList.add("opened");


        // Save the message to the collection
        savedNotes.unshift({
            jarTitle: jarTitle,
            number: noteIndex + 1,
            message: message
        });

        localStorage.setItem(
            "ourLittleCollection",
            JSON.stringify(savedNotes)
        );

        renderCollection();


        // Remember which note was collected
        usedNotes.push(noteIndex);

        localStorage.setItem(
            usedKey,
            JSON.stringify(usedNotes)
        );

       lastPickedTime = Date.now();

       localStorage.setItem(storageKey, lastPickedTime);

       pickedToday = true;
       updateCooldownDisplay();

        
        const hasMoreMessages = jarMessages.some(
            (_, index) => !usedNotes.includes(index)
        );

       // Update the button and timer
if (jarIndex === 0 && !hasMoreMessages) {
    button.disabled = true;
    button.textContent = "All notes collected ♡";
} else {
    updateCooldownDisplay();
}

        // Kiss animation only for the kisses jar
        if (jarIndex === 1 && kissAnimation) {

            kissAnimation.classList.remove("show");

            void kissAnimation.offsetWidth;

            kissAnimation.classList.add("show");

            setTimeout(() => {
                kissAnimation.classList.remove("show");
            }, 1800);
        }


        // Remove the opened paper after 3 seconds
        setTimeout(() => {
            note.remove();
        }, 3000);

    });

});


// COUNTDOWN

// COUNTDOWN
const targetDate = new Date(
    "2026-12-20T00:00:00+08:00"
).getTime();

let birthdayUnlocked = false;

function unlockBirthday() {

    if (birthdayUnlocked) return;

    birthdayUnlocked = true;

    // Hide the waiting screen
    document.querySelector(".waiting-screen").style.display = "none";

    const birthdayOpening = document.querySelector(".birthday-opening");
    const birthdayContent = document.querySelector(".birthday-content");

    // Show the envelope
    birthdayOpening.style.display = "flex";

    // Check if he has already opened his letter before
    const letterAlreadyOpened =
        localStorage.getItem("birthdayLetterOpened") === "true";

    if (letterAlreadyOpened) {
        birthdayOpening.classList.add("minimized");
        birthdayContent.classList.add("revealed");
    }
}

function updateCountdown() {

    const countdown = document.querySelector(".countdown");

    if (!countdown) return;

    const difference = targetDate - Date.now();

    if (difference <= 0) {
        unlockBirthday();
        return;
    }

    document.getElementById("days").textContent =
        Math.floor(difference / (1000 * 60 * 60 * 24));

    document.getElementById("hours").textContent =
        Math.floor((difference / (1000 * 60 * 60)) % 24);

    document.getElementById("minutes").textContent =
        Math.floor((difference / (1000 * 60)) % 60);

    document.getElementById("seconds").textContent =
        Math.floor((difference / 1000) % 60);
}

updateCountdown();

setInterval(updateCountdown, 1000);



const heartArea = document.getElementById("heart-area");
const heartScore = document.getElementById("heart-score");
const resetHeartGame = document.getElementById("reset-heart-game");

let score = 0;

function createHeart() {
    const heart = document.createElement("button");

    heart.textContent = "♥";
    heart.classList.add("game-heart");

    heart.style.left = Math.random() * 85 + "%";
    heart.style.top = Math.random() * 80 + "%";

    heart.addEventListener("click", () => {
        score++;
        heartScore.textContent = score;
        heart.remove();

        if (score === 10) {
            heartArea.innerHTML = `
                <div class="heart-surprise">
                    <h2>You found all my love!</h2>
                    <p>If only I could give you all these hearts in person ♡</p>
                </div>
            `;

            resetHeartGame.style.display = "inline-block";
        } else {
            createHeart();
        }
    });

    heartArea.appendChild(heart);
}

resetHeartGame.addEventListener("click", () => {
    score = 0;
    heartScore.textContent = "Hearts collected: 0";

    heartArea.innerHTML = "";
    resetHeartGame.style.display = "none";

    createHeart();
});

createHeart();


// ENVELOPE OPENING

// LETTER INTERACTION

// LETTER INTERACTION


// LETTER INTERACTION

const envelope = document.querySelector(".envelope");
const birthdayOpening = document.querySelector(".birthday-opening");
const closeLetter = document.querySelector(".close-letter");

// OPEN THE LETTER
envelope.addEventListener("click", () => {

    if (birthdayOpening.classList.contains("minimized")) {

        birthdayOpening.classList.remove("minimized");

        setTimeout(() => {
            envelope.classList.add("open");
        }, 800);

    } else {
        envelope.classList.add("open");
    }

});

// CLOSE THE LETTER
closeLetter.addEventListener("click", (event) => {

    event.stopPropagation();

    envelope.classList.remove("open");

    setTimeout(() => {

        localStorage.setItem("birthdayLetterOpened", "true");

        birthdayOpening.classList.add("minimized");

        document.querySelector(".birthday-content")
            .classList.add("revealed");

    }, 500);

});

// TIC TAC TOE

// TIC TAC TOE

const gameBoard = document.getElementById("tic-tac-toe-board");
const computerButton = document.getElementById("computer-mode");
const twoPlayerButton = document.getElementById("two-player-mode");
const gameMessage = document.getElementById("game-message");
const restartButton = document.getElementById("restart-game");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameMode = "";
let gameOver = false;

function createBoard() {
    gameBoard.innerHTML = "";

    for (let i = 0; i < 9; i++) {
        const square = document.createElement("button");

        square.classList.add("tic-square");
        square.textContent = board[i];

        square.addEventListener("click", () => playMove(i));

        gameBoard.appendChild(square);
    }
}

function playMove(index) {
    if (!gameMode || gameOver || board[index] !== "") return;

    board[index] = currentPlayer;
    createBoard();

    if (checkWinner()) return;

    if (board.every(square => square !== "")) {
        gameMessage.textContent = "It's a draw! ♡";
        gameOver = true;
        return;
    }

    if (gameMode === "computer" && currentPlayer === "X") {
        currentPlayer = "O";

        setTimeout(computerMove, 400);
    } else {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        gameMessage.textContent = currentPlayer + "'s turn!";
    }
}

function computerMove() {
    if (gameOver) return;

    const winningLines = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];

    function findBestMove(player) {
        for (const line of winningLines) {
            const empty = line.filter(i => board[i] === "");
            const filled = line.filter(i => board[i] === player);

            if (empty.length === 1 && filled.length === 2) {
                return empty[0];
            }
        }
        return null;
    }

    let move = findBestMove("O");

    if (move === null) {
        move = findBestMove("X");
    }

    if (move === null && board[4] === "") {
        move = 4;
    }

    if (move === null) {
        const corners = [0, 2, 6, 8].filter(i => board[i] === "");
        if (corners.length > 0) {
            move = corners[Math.floor(Math.random() * corners.length)];
        }
    }

    if (move === null) {
        const available = board
            .map((value, index) => value === "" ? index : null)
            .filter(index => index !== null);

        if (available.length > 0) {
            move = available[Math.floor(Math.random() * available.length)];
        }
    }

    if (move === null) return;

    board[move] = "O";
    createBoard();

    if (!checkWinner()) {
        if (board.every(square => square !== "")) {
            gameMessage.textContent = "It's a draw! ♡";
            gameOver = true;
        } else {
            currentPlayer = "X";
            gameMessage.textContent = "Your turn! ♡";
        }
    }
}

function checkWinner() {
    const winningLines = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];

    for (const line of winningLines) {
        const [a, b, c] = line;

        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
           if (gameMode === "computer" && board[a] === "X") {
    gameMessage.textContent =
        "You won!! you deserve a kiss yallah ekhtar mkan mmwah♡";
} else if (gameMode === "computer") {
    gameMessage.textContent =
        "The computer won! Your surprise is still waiting ♡";
} else {
    gameMessage.textContent =
        board[a] + " wins! What a lovely little victory ♡";
}
            gameOver = true;
            return true;
        }
    }

    return false;
}

function startGame(mode) {
    gameMode = mode;
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameOver = false;

    gameMessage.textContent = "X's turn! ♡";
    createBoard();
}

computerButton.addEventListener("click", () => startGame("computer"));
twoPlayerButton.addEventListener("click", () => startGame("two-player"));

restartButton.addEventListener("click", () => {
    if (gameMode) startGame(gameMode);
});

createBoard();


const passwordButton = document.getElementById("password-button");

passwordButton.addEventListener("click", function() {
    const enteredPassword = document
        .getElementById("anniversary-password")
        .value.trim().toLowerCase();

   if (enteredPassword === "basel03112026") {
   const screen = document.getElementById("password-screen");

screen.classList.add("opening");

setTimeout(() => {
    screen.style.display = "none";
}, 1200);
} else {
    document.getElementById("password-error").textContent =
        "Hmm, try our special date again ♡";
}
});
