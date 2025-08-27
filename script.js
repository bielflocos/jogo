document.addEventListener("DOMContentLoaded", () => {
    candyCrushGame();
  });
  
  function candyCrushGame() {
    // DOM Elements
    const grid = document.querySelector(".grid");
    const scoreDisplay = document.getElementById("score");
    const timerDisplay = document.getElementById("timer");
    const modeSelection = document.getElementById("modeSelection");
    const endlessButton = document.getElementById("endlessMode");
    const timedButton = document.getElementById("timedMode");
    const changeModeButton = document.getElementById("changeMode");
  
    // Game State
    const width = 8;
    const squares = [];
    let score = 0;
    let currentMode = null;
    let timeLeft = 0;
    let gameInterval = null;
    let timerInterval = null;
  
    const candyColors = [
      "url(https://raw.githubusercontent.com/arpit456jain/Amazing-Js-Projects/master/Candy%20Crush/utils/red-candy.png)",
      "url(https://raw.githubusercontent.com/arpit456jain/Amazing-Js-Projects/master/Candy%20Crush/utils/blue-candy.png)",
      "url(https://raw.githubusercontent.com/arpit456jain/Amazing-Js-Projects/master/Candy%20Crush/utils/green-candy.png)",
      "url(https://raw.githubusercontent.com/arpit456jain/Amazing-Js-Projects/master/Candy%20Crush/utils/yellow-candy.png)",
      "url(https://raw.githubusercontent.com/arpit456jain/Amazing-Js-Projects/master/Candy%20Crush/utils/orange-candy.png)",
      "url(https://raw.githubusercontent.com/arpit456jain/Amazing-Js-Projects/master/Candy%20Crush/utils/purple-candy.png)",
    ];
  
    // Create the Game Board
    function createBoard() {
      grid.innerHTML = "";
      squares.length = 0;
      for (let i = 0; i < width * width; i++) {
        const square = document.createElement("div");
        square.setAttribute("draggable", true);
        square.setAttribute("id", i);
        let randomColor = Math.floor(Math.random() * candyColors.length);
        square.style.backgroundImage = candyColors[randomColor];
        grid.appendChild(square);
        squares.push(square);
      }
  
      // Mouse drag events
      squares.forEach(square => square.addEventListener("dragstart", dragStart));
      squares.forEach(square => square.addEventListener("dragend", dragEnd));
      squares.forEach(square => square.addEventListener("dragover", e => e.preventDefault()));
      squares.forEach(square => square.addEventListener("dragenter", e => e.preventDefault()));
      squares.forEach(square => square.addEventListener("drop", dragDrop));
  
      // Touch events
      let touchStartX, touchStartY;
  
      squares.forEach(square => {
        square.addEventListener("touchstart", (e) => {
          e.preventDefault();
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          squareIdBeingDragged = parseInt(square.id);
          colorBeingDragged = square.style.backgroundImage;
        });
  
        square.addEventListener("touchend", (e) => {
          e.preventDefault();
          let touchEndX = e.changedTouches[0].clientX;
          let touchEndY = e.changedTouches[0].clientY;
  
          let diffX = touchEndX - touchStartX;
          let diffY = touchEndY - touchStartY;
  
          if (Math.abs(diffX) > Math.abs(diffY)) {
            squareIdBeingReplaced = diffX > 0 ? squareIdBeingDragged + 1 : squareIdBeingDragged - 1;
          } else {
            squareIdBeingReplaced = diffY > 0 ? squareIdBeingDragged + width : squareIdBeingDragged - width;
          }
  
          if (squareIdBeingReplaced >= 0 && squareIdBeingReplaced < width * width) {
            colorBeingReplaced = squares[squareIdBeingReplaced].style.backgroundImage;
            squares[squareIdBeingDragged].style.backgroundImage = colorBeingReplaced;
            squares[squareIdBeingReplaced].style.backgroundImage = colorBeingDragged;
            dragEnd();
          }
        });
      });
    }
  
    // Drag and Drop
    let colorBeingDragged, colorBeingReplaced, squareIdBeingDragged, squareIdBeingReplaced;
  
    function dragStart() {
      colorBeingDragged = this.style.backgroundImage;
      squareIdBeingDragged = parseInt(this.id);
    }
  
    function dragDrop() {
      colorBeingReplaced = this.style.backgroundImage;
      squareIdBeingReplaced = parseInt(this.id);
      this.style.backgroundImage = colorBeingDragged;
      squares[squareIdBeingDragged].style.backgroundImage = colorBeingReplaced;
    }
  
    function dragEnd() {
      let validMoves = [
        squareIdBeingDragged - 1,
        squareIdBeingDragged - width,
        squareIdBeingDragged + 1,
        squareIdBeingDragged + width
      ];
      let validMove = validMoves.includes(squareIdBeingReplaced);
  
      if (squareIdBeingReplaced && validMove) {
        squareIdBeingReplaced = null;
      } else if (squareIdBeingReplaced && !validMove) {
        squares[squareIdBeingReplaced].style.backgroundImage = colorBeingReplaced;
        squares[squareIdBeingDragged].style.backgroundImage = colorBeingDragged;
      } else {
        squares[squareIdBeingDragged].style.backgroundImage = colorBeingDragged;
      }
    }
  
    // Move Candies
    function moveIntoSquareBelow() {
      for (let i = 0; i < width; i++) {
        if (squares[i].style.backgroundImage === "") {
          let randomColor = Math.floor(Math.random() * candyColors.length);
          squares[i].style.backgroundImage = candyColors[randomColor];
        }
      }
      for (let i = 0; i < width * (width - 1); i++) {
        if (squares[i + width].style.backgroundImage === "") {
          squares[i + width].style.backgroundImage = squares[i].style.backgroundImage;
          squares[i].style.backgroundImage = "";
        }
      }
    }
  
    // Check Matches
    function checkRowForFour() {
      for (let i = 0; i < 60; i++) {
        if (i % width >= width - 3) continue;
        let row = [i, i + 1, i + 2, i + 3];
        let decidedColor = squares[i].style.backgroundImage;
        if (row.every(index => squares[index].style.backgroundImage === decidedColor && decidedColor !== "")) {
          score += 4;
          scoreDisplay.innerHTML = score;
          row.forEach(index => squares[index].style.backgroundImage = "");
        }
      }
    }
  
    function checkColumnForFour() {
      for (let i = 0; i < 40; i++) {
        let col = [i, i + width, i + 2 * width, i + 3 * width];
        let decidedColor = squares[i].style.backgroundImage;
        if (col.every(index => squares[index].style.backgroundImage === decidedColor && decidedColor !== "")) {
          score += 4;
          scoreDisplay.innerHTML = score;
          col.forEach(index => squares[index].style.backgroundImage = "");
        }
      }
    }
  
    function checkRowForThree() {
      for (let i = 0; i < 62; i++) {
        if (i % width >= width - 2) continue;
        let row = [i, i + 1, i + 2];
        let decidedColor = squares[i].style.backgroundImage;
        if (row.every(index => squares[index].style.backgroundImage === decidedColor && decidedColor !== "")) {
          score += 3;
          scoreDisplay.innerHTML = score;
          row.forEach(index => squares[index].style.backgroundImage = "");
        }
      }
    }
  
    function checkColumnForThree() {
      for (let i = 0; i < 48; i++) {
        let col = [i, i + width, i + 2 * width];
        let decidedColor = squares[i].style.backgroundImage;
        if (col.every(index => squares[index].style.backgroundImage === decidedColor && decidedColor !== "")) {
          score += 3;
          scoreDisplay.innerHTML = score;
          col.forEach(index => squares[index].style.backgroundImage = "");
        }
      }
    }
  
    // Game Loop
    function gameLoop() {
      checkRowForFour();
      checkColumnForFour();
      checkRowForThree();
      checkColumnForThree();
      moveIntoSquareBelow();
    }
  
    // Start Game
    function startGame(mode) {
      currentMode = mode;
      modeSelection.style.display = "none";
      grid.style.display = "flex";
      scoreDisplay.parentElement.style.display = "flex";
      createBoard();
      score = 0;
      scoreDisplay.innerHTML = score;
      gameInterval = setInterval(gameLoop, 100);
  
      if (mode === "timed") {
        timeLeft = 120;
        updateTimer();
        timerInterval = setInterval(() => {
          timeLeft--;
          updateTimer();
          if (timeLeft <= 0) {
            clearInterval(timerInterval);
            endGame();
          }
        }, 1000);
      } else {
        timerDisplay.innerHTML = "";
      }
    }
  
    function updateTimer() {
      let m = Math.floor(timeLeft / 60);
      let s = timeLeft % 60;
      timerDisplay.innerHTML = `Time Left: ${m}:${s.toString().padStart(2, "0")}`;
    }
  
    function endGame() {
      clearInterval(gameInterval);
      squares.forEach(sq => sq.setAttribute("draggable", false));
      alert(`Time's Up! Your score is ${score}`);
    }
  
    function changeMode() {
      clearInterval(gameInterval);
      if (currentMode === "timed") clearInterval(timerInterval);
      grid.style.display = "none";
      scoreDisplay.parentElement.style.display = "none";
      modeSelection.style.display = "flex";
    }
  
    // Events
    endlessButton.addEventListener("click", () => startGame("endless"));
    timedButton.addEventListener("click", () => startGame("timed"));
    changeModeButton.addEventListener("click", changeMode);
  }
  