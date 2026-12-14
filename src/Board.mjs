export class Board {
  width;
  height;

  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.boardString = this.initializeBoard();
  }

  initializeBoard() {
    let boardString = "";
    for (let x = 0; x < this.width; x++) {
      for (let y = 0; y < this.height; y++) {
        boardString += ".";
      }
      boardString += "\n";
    }
    return boardString;
  }

  toString() {
    return this.boardString;
  }
}
