export class Board {
  width;
  height;

  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.board = this.initializeBoard();
    this.blocks = [];
    this.fallingPiece = {};
    this.falling = false;
  }

  initializeBoard() {
    let board = [];
    for (let x = 0; x < this.height; x++) {
      let row = [];
      for (let y = 0; y < this.width; y++) {
        row.push(".");
      }
      board.push(row);
    }
    return board;
  }

  toString() {
    let boardString = "";
    for (let i = 0; i < this.height; i++) {
      for (let j = 0; j < this.width; j++) {
        boardString += this.board[i][j];
      }
      boardString += "\n";
    }
    return boardString;
  }

  middle() {
    return Math.round(this.width / 2) - 1;
  }

  drop(value) {
    if (this.falling) throw new Error("already falling");
    const xPos = this.width % 2 === 0 ? this.middle() - 1 : this.middle();
    if (value?.shape) {
      this.fallingPiece?.value && this.updateBlocksList();
      const symbol = value.shape.shape.flat().find((x) => x !== ".");
      this.fallingPiece = { shape: value, value: symbol, coords: [] };
      for (let i = 0; i < value.shape.shape.length; i++) {
        for (let j = 0; j < value.shape.shape[0].length; j++) {
          if (value.shape.shape[i][j] !== ".") {
            this.board[i][xPos + j] = value.shape.shape[i][j];
            this.fallingPiece.coords.push({ x: xPos + j, y: this.height - 1 - i });
          }
        }
      }
    } else {
      this.fallingPiece = { value: value, coords: [{ x: xPos, y: this.height - 1 }] };
      this.board[0][xPos] = value;
    }
    this.falling = true;
  }

  tick() {
    if (this.falling) {
      this.moveBlockDown();
      this.updateBoard();
    }
  }

  moveBlockDown() {
    let bottom = Math.min(...this.fallingPiece.coords.map((pos) => pos.y)) === 0;
    if (!bottom) {
      bottom = this.fallingPiece.coords.some((pos) =>
        this.blocks.some((block) =>
          block.coords.some((existingPos) => existingPos.x === pos.x && existingPos.y == pos.y - 1)
        )
      );
    }
    if (bottom) {
      this.fallingPiece?.value && this.updateBlocksList();
      this.falling = false;
      this.fallingPiece = { coords: [] };
    } else {
      for (const pos of this.fallingPiece.coords) pos.y -= 1;
    }
  }

  updateBoard() {
    for (const pos of this.fallingPiece.coords) {
      if (!this.fallingPiece.coords.some((existingPos) => existingPos.x === pos.x && existingPos.y === pos.y + 1)) {
        if (this.height - 1 - (pos.y + 1) >= 0) this.board[this.height - 1 - (pos.y + 1)][pos.x] = ".";
      }
      if (!this.fallingPiece.coords.some((existingPos) => existingPos.x === pos.x + 1 && existingPos.y === pos.y)) {
        if (
          !this.blocks.some((block) =>
            block.coords.some((blockPos) => blockPos.x === pos.x + 1 && blockPos.y === pos.y)
          )
        )
          this.board[this.height - 1 - pos.y][pos.x + 1] = ".";
      }
      if (!this.fallingPiece.coords.some((existingPos) => existingPos.x === pos.x - 1 && existingPos.y === pos.y)) {
        if (
          !this.blocks.some((block) =>
            block.coords.some((blockPos) => blockPos.x === pos.x - 1 && blockPos.y === pos.y)
          )
        )
          this.board[this.height - 1 - pos.y][pos.x - 1] = ".";
      }
      this.board[this.height - 1 - pos.y][pos.x] = this.fallingPiece.value;
    }
  }

  updateBlocksList() {
    this.blocks.push({
      value: this.fallingPiece.value,
      coords: this.fallingPiece.coords,
    });
  }

  hasFalling() {
    return this.falling;
  }

  moveBlockLeft() {
    if (
      !this.fallingPiece.coords.some(
        (pos) =>
          pos.x === 0 ||
          this.blocks.some((block) =>
            block.coords.some((existingPos) => existingPos.x === pos.x - 1 && existingPos.y === pos.y)
          )
      )
    ) {
      for (const pos of this.fallingPiece.coords) pos.x -= 1;
      this.updateBoard();
    }
  }

  moveBlockRight() {
    if (
      !this.fallingPiece.coords.some(
        (pos) =>
          pos.x === this.width - 1 ||
          this.blocks.some((block) =>
            block.coords.some((existingPos) => existingPos.x === pos.x + 1 && existingPos.y === pos.y)
          )
      )
    )
      if (!this.fallingPiece.coords.some((pos) => pos.x === this.width - 1)) {
        for (const pos of this.fallingPiece.coords) pos.x += 1;
        this.updateBoard();
      }
  }

  findMiddleOfPiece(piece) {
    const xSorted = piece.coords.map((pos) => pos.x).sort((a, b) => a - b);
    const ySorted = piece.coords.map((pos) => pos.y).sort((a, b) => a - b);
    return [xSorted, ySorted];
  }

  wallKick(premiseRadius, direction) {
    return this.checkPremise(premiseRadius, true, direction);
  }

  checkPremise(premiseRadius, kick = false, kickDirection = "") {
    const rotatingPieceCoords = [];
    const piece = {
      ...this.fallingPiece,
      coords: kick
        ? kickDirection === "right"
          ? this.fallingPiece.coords.map((pos) => ({ x: pos.x + premiseRadius, y: pos.y }))
          : this.fallingPiece.coords.map((pos) => ({ x: pos.x - premiseRadius, y: pos.y }))
        : this.fallingPiece.coords,
    };
    const [xSorted, ySorted] = this.findMiddleOfPiece(piece);
    const [middleX, middleY] = [xSorted[premiseRadius], ySorted[1]];
    for (let dy = premiseRadius; dy >= -premiseRadius; dy--) {
      for (let dx = -premiseRadius; dx <= premiseRadius; dx++) {
        if (!kick) {
          const kickAwayFromBlock = this.blocks.some((block) =>
            block.coords.some(
              (blockPos) =>
                blockPos.x === middleX + dx &&
                blockPos.y === middleY + dy &&
                !this.fallingPiece.coords.some((pos) => pos.x === blockPos.x && pos.y === blockPos.y)
            )
          );
          if (middleX + dx > this.width - 1) return this.wallKick(premiseRadius, "left");
          if (middleX + dx < 0) return this.wallKick(premiseRadius, "right");
          if (kickAwayFromBlock) {
            const leftKick = this.wallKick(premiseRadius, "left");
            if (leftKick.length !== 0) return leftKick;
            const rightKick = this.wallKick(premiseRadius, "right");
            if (rightKick.length !== 0) return rightKick;
            return [];
          }
        }

        if (
          this.board[this.height - 1 - (middleY + dy)][middleX + dx] !== "." &&
          !this.fallingPiece.coords.some((pos) => pos.x === middleX + dx && pos.y === middleY + dy)
        )
          return [];
        rotatingPieceCoords.push([middleX + dx, middleY + dy]);
      }
    }
    return rotatingPieceCoords;
  }

  rotateBlock(direction) {
    let premiseRadius;
    if (this.fallingPiece.value === "T" || this.fallingPiece.value === "O") {
      premiseRadius = 1;
    } else if (this.fallingPiece.value === "I") {
      premiseRadius = 2;
    }
    const rotatingPieceCoords = this.checkPremise(premiseRadius);
    if (rotatingPieceCoords.length === 0) return;
    let rotatedBlock =
      direction === "left" ? this.fallingPiece.shape.rotateLeft() : this.fallingPiece.shape.rotateRight();
    this.fallingPiece.shape = rotatedBlock;
    rotatedBlock = rotatedBlock.orientation();
    this.fallingPiece.coords = [];
    let index = 0;
    for (let i = 0; i < rotatedBlock.shape.length; i++) {
      for (let j = 0; j < rotatedBlock.shape[0].length; j++) {
        const pos = rotatingPieceCoords[index++];
        if (rotatedBlock.shape[i][j] !== ".") this.fallingPiece.coords.push({ x: pos[0], y: pos[1] });
        this.board[this.height - 1 - pos[1]][pos[0]] = rotatedBlock.shape[i][j];
      }
    }
  }

  playerMoveBlockDown() {
    this.moveBlockDown();
    this.updateBoard();
  }
}
