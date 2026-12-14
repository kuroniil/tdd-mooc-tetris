export class Board {
  width;
  height;

  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.board = this.initializeBoard();
  }

  initializeBoard() {
    let board = [];
    for (let x = 0; x < this.width; x++) {
      let row = [];
      for (let y = 0; y < this.height; y++) {
        row.push(".");
      }
      board.push(row);
    }
    return board;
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

  middle() {
    return Math.round(this.width / 2) - 1;
  }

  drop() {
    this.board[0][this.middle()] = "X";
  }
}
