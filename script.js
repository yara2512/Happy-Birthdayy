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

    // Shuffle the available notes randomly
const shuffledIndexes = [...availableIndexes];

for (let i = shuffledIndexes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffledIndexes[i], shuffledIndexes[j]] =
        [shuffledIndexes[j], shuffledIndexes[i]];
}

// Create the notes in random order
shuffledIndexes.forEach(index => {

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
// Hide only the countdown
document.querySelector(".countdown").style.display = "none";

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

const birthdayContent = document.querySelector(".birthday-content");
const gamesRoom = document.getElementById("games-room");
const enterGames = document.getElementById("enter-games");
const backToBirthday = document.getElementById("back-to-birthday");

console.log("Birthday content:", birthdayContent);
console.log("Games room:", gamesRoom);
console.log("Enter button:", enterGames);

enterGames.addEventListener("click", function() {
    birthdayContent.style.display = "none";
    birthdayOpening.style.display = "none";
    gamesRoom.style.display = "block";
    window.scrollTo(0, 0);
});
backToBirthday.addEventListener("click", function() {
    gamesRoom.style.display = "none";
    birthdayContent.style.display = "block";
    birthdayOpening.style.display = "flex";
    window.scrollTo(0, 0);
});

// GAMES ROOM NAVIGATION

const gameMenu = document.querySelector(".games-grid");
const gameScreens = document.querySelectorAll(".game-screen");

function showGame(gameId) {
    gameMenu.style.display = "none";

    gameScreens.forEach(screen => {
        screen.style.display = "none";
    });

    document.getElementById(gameId).style.display = "block";
}

function showGameMenu() {
    gameScreens.forEach(screen => {
        screen.style.display = "none";
    });

    gameMenu.style.display = "grid";
}

// Open each game
document.getElementById("open-heart-game").addEventListener("click", function() {
    showGame("heart-game");
});

document.getElementById("open-tic-game").addEventListener("click", function() {
    showGame("tic-game");
});

document.getElementById("open-memory-game").addEventListener("click", function() {
    showGame("memory-game");
});

document.getElementById("open-puzzle-game").addEventListener("click", function() {
    showGame("puzzle-game");
});

// Back to the games menu
document.querySelectorAll(".game-back").forEach(button => {
    button.addEventListener("click", showGameMenu);
});

// MEMORY MATCH GAME

const memoryBoard = document.getElementById("memory-board");

const memorySymbols = ["♡", "✧", "❀", "☆", "☾", "♧", "✿", "∞"];

let memoryCards = [...memorySymbols, ...memorySymbols];

memoryCards.sort(() => Math.random() - 0.5);

let flippedCards = [];
let matchedPairs = 0;
let memoryLocked = false;

function createMemoryGame() {
    memoryBoard.innerHTML = "";

    memoryCards.forEach((symbol, index) => {
        const card = document.createElement("button");

        card.classList.add("memory-card");
        card.textContent = "?";

        card.addEventListener("click", function() {
            if (memoryLocked || card.classList.contains("matched") || flippedCards.includes(card)) {
                return;
            }

            card.textContent = symbol;
            flippedCards.push(card);

            if (flippedCards.length === 2) {
                memoryLocked = true;

                if (flippedCards[0].textContent === flippedCards[1].textContent) {
                    flippedCards.forEach(flippedCard => {
                        flippedCard.classList.add("matched");
                    });

                    matchedPairs++;
                    flippedCards = [];
                    memoryLocked = false;

                    if (matchedPairs === 8) {
                        document.getElementById("memory-message").textContent =
                            "You found them all! I love youuuu♡";
                    }

                } else {
                    setTimeout(() => {
                        flippedCards.forEach(flippedCard => {
                            flippedCard.textContent = "?";
                        });

                        flippedCards = [];
                        memoryLocked = false;
                    }, 800);
                }
            }
        });

        memoryBoard.appendChild(card);
    });
}

createMemoryGame();


// REAL 50-PIECE JIGSAW PUZZLE

const puzzleBoard = document.getElementById("puzzle-board");
const puzzlePiecesArea = document.getElementById("puzzle-pieces");
const puzzleMessage = document.getElementById("puzzle-message");

const puzzleRows = 5;
const puzzleCols = 10;
const totalPieces = puzzleRows * puzzleCols;

let placedPieces = 0;

// Create matching random tabs for neighbouring pieces
const horizontalTabs = Array.from(
    { length: puzzleRows - 1 },
    () => Array.from(
        { length: puzzleCols },
        () => Math.random() < 0.5 ? 1 : -1
    )
);

const verticalTabs = Array.from(
    { length: puzzleRows },
    () => Array.from(
        { length: puzzleCols - 1 },
        () => Math.random() < 0.5 ? 1 : -1
    )
);

// Draw one edge of a jigsaw piece
function makeEdge(x1, y1, x2, y2, nx, ny, polarity) {
    if (polarity === 0) {
        return `L ${x2} ${y2}`;
    }

    const dx = x2 - x1;
    const dy = y2 - y1;
    const bump = polarity * 15;

    function point(t, offset = 0) {
        return [
            x1 + dx * t + nx * offset,
            y1 + dy * t + ny * offset
        ];
    }

    const p35 = point(0.35);
    const p42 = point(0.42, bump * 0.55);
    const p46 = point(0.46, bump * 0.55);
    const p50 = point(0.50, bump);
    const p57 = point(0.57, bump);
    const p58 = point(0.58, bump * 0.55);
    const p65 = point(0.65);

    return `
        L ${p35.join(" ")}
        C ${point(0.35, bump * 0.55).join(" ")}
          ${p42.join(" ")}
          ${p42.join(" ")}
        C ${p46.join(" ")}
          ${p50.join(" ")}
          ${p50.join(" ")}
        C ${p57.join(" ")}
          ${p58.join(" ")}
          ${p58.join(" ")}
        C ${point(0.65, bump * 0.55).join(" ")}
          ${p65.join(" ")}
          ${p65.join(" ")}
        L ${x2} ${y2}
    `;
}

// Create the shape of each piece
function getPiecePath(row, col) {
    const top = row === 0 ? 0 : -horizontalTabs[row - 1][col];
    const right = col === puzzleCols - 1 ? 0 : verticalTabs[row][col];
    const bottom = row === puzzleRows - 1 ? 0 : horizontalTabs[row][col];
    const left = col === 0 ? 0 : -verticalTabs[row][col - 1];

    return `
        M 0 0
        ${makeEdge(0, 0, 100, 0, 0, -1, top)}
        ${makeEdge(100, 0, 100, 100, 1, 0, right)}
        ${makeEdge(100, 100, 0, 100, 0, 1, bottom)}
        ${makeEdge(0, 100, 0, 0, -1, 0, left)}
        Z
    `;
}

// Create an individual piece
function createPiece(index) {
    const row = Math.floor(index / puzzleCols);
    const col = index % puzzleCols;

    const holder = document.createElement("div");
    holder.classList.add("puzzle-piece-holder");
    holder.draggable = true;
    holder.dataset.index = index;

    const path = getPiecePath(row, col);
    const clipId = `puzzle-clip-${index}`;

    holder.innerHTML = `
        <svg viewBox="-18 -18 136 136"
             width="136%" height="136%"
             xmlns="http://www.w3.org/2000/svg">

            <defs>
                <clipPath id="${clipId}">
                    <path d="${path}"/>
                </clipPath>
            </defs>

            <image
                href="IMG_1625.jpg"
                x="${-col * 100}"
                y="${-row * 100}"
                width="1000"
                height="500"
                preserveAspectRatio="none"
                clip-path="url(#${clipId})"
            />

            <path
                d="${path}"
                fill="none"
                stroke="#FFF6E9"
                stroke-width="1.5"
            />
        </svg>
    `;

    holder.addEventListener("dragstart", event => {
        event.dataTransfer.setData("text/plain", index);
    });

    return holder;
}

// Build the puzzle

function createJigsaw() {
    puzzleBoard.innerHTML = "";
    puzzlePiecesArea.innerHTML = "";
    puzzleMessage.textContent = "";
    placedPieces = 0;

    // Let pieces be dropped anywhere on the board
    puzzleBoard.addEventListener("dragover", event => {
        event.preventDefault();
    });

    puzzleBoard.addEventListener("drop", event => {
        event.preventDefault();

        const index = Number(
            event.dataTransfer.getData("text/plain")
        );

        const piece = document.querySelector(
            `.puzzle-piece-holder[data-index="${index}"]`
        );

        if (!piece || piece.dataset.locked === "true") return;

        const rect = puzzleBoard.getBoundingClientRect();

        const cellWidth = rect.width / puzzleCols;
        const cellHeight = rect.height / puzzleRows;

        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        const col = Math.floor(mouseX / cellWidth);
        const row = Math.floor(mouseY / cellHeight);

        const pieceWidth = cellWidth;
        const pieceHeight = cellHeight;

        // Keep misplaced pieces inside the board
        const left = Math.max(
            0,
            Math.min(mouseX - pieceWidth / 2, rect.width - pieceWidth)
        );

        const top = Math.max(
            0,
            Math.min(mouseY - pieceHeight / 2, rect.height - pieceHeight)
        );

        piece.classList.add("on-board");
        piece.style.left = left + "px";
        piece.style.top = top + "px";
        puzzleBoard.appendChild(piece);

        // Check whether the piece is in its correct cell
        if (row * puzzleCols + col === index) {
            piece.style.left = (col * cellWidth) + "px";
            piece.style.top = (row * cellHeight) + "px";

            piece.dataset.locked = "true";
            piece.draggable = false;
            piece.classList.add("placed");

            placedPieces++;

            if (placedPieces === totalPieces) {
                puzzleMessage.textContent =
                    "YOU DID IT!! You put our picture back together ♡";
            }
        }
    });

    // Shuffle all 50 pieces
    const shuffled = Array.from(
        { length: totalPieces },
        (_, i) => i
    );

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    shuffled.forEach(index => {
        puzzlePiecesArea.appendChild(createPiece(index));
    });
}

createJigsaw();


// AUTOMATIC PAGE SCROLL WHILE DRAGGING PUZZLE PIECES

document.addEventListener("dragover", function(event) {
    const edgeSize = 100;
    const scrollSpeed = 15;

    // Scroll upwards when the mouse reaches the top
    if (event.clientY < edgeSize) {
        window.scrollBy(0, -scrollSpeed);
    }

    // Scroll downwards when the mouse reaches the bottom
    else if (window.innerHeight - event.clientY < edgeSize) {
        window.scrollBy(0, scrollSpeed);
    }
});

