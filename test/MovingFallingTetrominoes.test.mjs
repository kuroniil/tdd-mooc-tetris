import { beforeEach, describe, test } from "vitest";
import { expect } from "chai";
import { Board } from "../src/Board.mjs";
import { Tetromino } from "../src/Tetromino.mjs";

describe("Moving falling tetrominoes", () => {
  let board;
  beforeEach(() => {
    board = new Board(10, 6);
  });

  test("a falling tetromino can be moved left", () => {
    board.drop(Tetromino.T_SHAPE);
    board.tick();
    board.tick();
    board.moveBlockLeft();
    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ...T......
       ..TTT.....
       ..........
       ..........`
    );
  });

  test("a falling tetromino can be moved right", () => {
    board.drop(Tetromino.T_SHAPE);
    board.tick();
    board.tick();
    board.moveBlockRight();
    expect(board.toString()).to.equalShape(
      `..........
       ..........
       .....T....
       ....TTT...
       ..........
       ..........`
    );
  });

  test("a falling tetromino can be moved down", () => {
    board.drop(Tetromino.T_SHAPE);
    board.tick();
    board.playerMoveBlockDown();
    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ....T.....
       ...TTT....
       ..........
       ..........`
    );
  });

  test("a falling tetromino cannot me moved left beyond the board", () => {
    board.drop(Tetromino.T_SHAPE);
    board.tick();
    board.tick();
    for (let i = 0; i < 10; i++) board.moveBlockLeft();
    expect(board.toString()).to.equalShape(
      `..........
       ..........
       .T........
       TTT.......
       ..........
       ..........`
    );
  });

  test("a falling tetromino cannot me moved left beyond the board", () => {
    board.drop(Tetromino.T_SHAPE);
    board.tick();
    board.tick();
    for (let i = 0; i < 10; i++) board.moveBlockRight();
    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ........T.
       .......TTT
       ..........
       ..........`
    );
  });

  test("a falling tetromino cannot me moved down beyond the board", () => {
    board.drop(Tetromino.T_SHAPE);
    board.tick();
    board.tick();
    for (let i = 0; i < 10; i++) board.playerMoveBlockDown();
    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ..........
       ..........
       ....T.....
       ...TTT....`
    );
  });

  test("a falling tetromino cannot be moved left through other blocks", () => {
    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 8; i++) {
      board.moveBlockLeft();
      board.playerMoveBlockDown();
    }
    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 8; i++) board.moveBlockLeft();
    for (let i = 0; i < 8; i++) board.playerMoveBlockDown();

    expect(board.toString()).to.equalShape(
      `..........
       ..........
       OO........
       OO........
       OO........
       OO........`
    );
    board.drop(Tetromino.T_SHAPE);
    board.tick();
    for (let i = 0; i < 8; i++) board.moveBlockLeft();
    expect(board.toString()).to.equalShape(
      `..........
       ...T......
       OOTTT.....
       OO........
       OO........
       OO........`
    );
  });

  test("a falling tetromino cannot be moved right through other blocks", () => {
    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 8; i++) {
      board.moveBlockRight();
      board.playerMoveBlockDown();
    }
    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 8; i++) board.moveBlockRight();
    for (let i = 0; i < 8; i++) board.playerMoveBlockDown();

    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ........OO
       ........OO
       ........OO
       ........OO`
    );
    board.drop(Tetromino.T_SHAPE);
    board.tick();
    board.tick();
    for (let i = 0; i < 8; i++) board.moveBlockRight();
    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ......T.OO
       .....TTTOO
       ........OO
       ........OO`
    );
  });

  test("a falling tetromino cannot be moved downwards through other blocks", () => {
    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 8; i++) {
      board.moveBlockRight();
      board.playerMoveBlockDown();
    }
    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 8; i++) board.playerMoveBlockDown();

    expect(board.toString()).to.equalShape(
      `..........
       ..........
       .......... 
       .......... 
       ....OO..OO
       ....OO..OO`
    );
    board.drop(Tetromino.T_SHAPE);
    for (let i = 0; i < 8; i++) board.moveBlockRight();
    for (let i = 0; i < 8; i++) board.playerMoveBlockDown();
    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ........T. 
       .......TTT 
       ....OO..OO
       ....OO..OO`
    );
  });
});
