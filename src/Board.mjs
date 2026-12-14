export class Board {
  width;
  height;

  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.boardString = this.initializeBoard();
    this.board;
  }

  initializeBoard() {
    let boardString = "";
    let board = [];
    for (let x = 0; x < this.width; x++) {
      let row = [];
      for (let y = 0; y < this.height; y++) {
        boardString += ".";
        row.push(".");
      }
      boardString += "\n";
      board.push(row);
    }
    this.board = board;
    return boardString;
  }

  toString() {
    let boardString = "";
    for (let i = 0; i < this.width; i++) {
      for (let j = 0; j < this.height; j++) {
        boardString += this.board[i][j];
      }
      boardString += "\n";
    }
    return boardString;
  }
}
