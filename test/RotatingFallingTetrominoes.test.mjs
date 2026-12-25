import { beforeEach, describe, test } from "vitest";
import { expect } from "chai";
import { Board } from "../src/Board.mjs";
import { Tetromino } from "../src/Tetromino.mjs";

describe("Rotating falling tetrominoes", () => {
  let board;
  beforeEach(() => {
    board = new Board(10, 6);
  });

  test("a falling T-shape tetromino can be rotated left", () => {
    board.drop(Tetromino.T_SHAPE);
    board.tick();
    board.rotateBlock("left");
    expect(board.toString()).to.equalShape(
      `..........
       ....T.....
       ...TT.....
       ....T.....
       ..........
       ..........`
    );
  });

  test("a falling I-shape tetromino can be rotated left", () => {
    board.drop(Tetromino.I_SHAPE);
    board.rotateBlock("left");
    expect(board.toString()).to.equalShape(
      `.....I....
       .....I....
       .....I....
       .....I....
       ..........
       ..........`
    );
  });

  test("a falling T-shape tetromino can be rotated right", () => {
    board.drop(Tetromino.T_SHAPE);
    board.tick();
    board.rotateBlock("right");
    expect(board.toString()).to.equalShape(
      `..........
       ....T.....
       ....TT....
       ....T.....
       ..........
       ..........`
    );
  });

  test("a falling I-shape tetromino can be rotated right", () => {
    board.drop(Tetromino.I_SHAPE);
    board.rotateBlock("right");
    expect(board.toString()).to.equalShape(
      `.....I....
       .....I....
       .....I....
       .....I....
       ..........
       ..........`
    );
  });

  test("a falling T-shape tetromino can't be rotated if there is no room to rotate", () => {
    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 8; i++) {
      board.moveBlockLeft();
      board.playerMoveBlockDown();
    }
    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 8; i++) board.moveBlockLeft();
    for (let i = 0; i < 8; i++) board.playerMoveBlockDown();

    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 8; i++) {
      board.moveBlockRight();
      board.playerMoveBlockDown();
    }
    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 8; i++) board.moveBlockRight();
    for (let i = 0; i < 8; i++) board.playerMoveBlockDown();

    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 2; i++) board.moveBlockRight();
    for (let i = 0; i < 8; i++) board.playerMoveBlockDown();

    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 2; i++) board.moveBlockRight();
    for (let i = 0; i < 8; i++) board.playerMoveBlockDown();

    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 8; i++) board.playerMoveBlockDown();

    board.drop(Tetromino.T_SHAPE);
    board.rotateBlock("right");

    board.moveBlockLeft();
    board.moveBlockLeft();
    board.tick();
    board.tick();
    board.tick();

    expect(board.toString()).to.equalShape(
      `..........
       ..........
       OO....OOOO
       OOT...OOOO
       OOTTOOOOOO
       OOT.OOOOOO`
    );
    board.rotateBlock("right");
    expect(board.toString()).to.equalShape(
      `..........
       ..........
       OO....OOOO
       OOT...OOOO
       OOTTOOOOOO
       OOT.OOOOOO`
    );
    board.rotateBlock("left");
    expect(board.toString()).to.equalShape(
      `..........
       ..........
       OO....OOOO
       OOT...OOOO
       OOTTOOOOOO
       OOT.OOOOOO`
    );
  });

  test("a falling I-shape tetromino can't be rotated if there is no room to rotate", () => {
    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 8; i++) {
      board.moveBlockLeft();
      board.playerMoveBlockDown();
    }
    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 8; i++) board.moveBlockLeft();
    for (let i = 0; i < 8; i++) board.playerMoveBlockDown();

    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 8; i++) {
      board.moveBlockRight();
      board.playerMoveBlockDown();
    }
    board.drop(Tetromino.O_SHAPE);
    for (let i = 0; i < 8; i++) board.moveBlockRight();
    for (let i = 0; i < 8; i++) board.playerMoveBlockDown();

    board.drop(Tetromino.I_SHAPE);

    expect(board.toString()).to.equalShape(
      `..........
       ..........
       OO.IIII.OO
       OO......OO
       OO......OO
       OO......OO`
    );
    board.rotateBlock("right");
    board.moveBlockRight();
    board.moveBlockRight();

    board.playerMoveBlockDown();
    board.playerMoveBlockDown();
    board.playerMoveBlockDown();

    board.drop(Tetromino.I_SHAPE);
    board.rotateBlock("right");

    expect(board.toString()).to.equalShape(
      `..........
       ..........
       OO.IIIIIOO
       OO.....IOO
       OO.....IOO
       OO.....IOO`
    );
    board.rotateBlock("left");
    expect(board.toString()).to.equalShape(
      `..........
       ..........
       OO.IIIIIOO
       OO.....IOO
       OO.....IOO
       OO.....IOO`
    );
  });

  test("a falling T-shape tetromino will wall kick against the edge of the board", () => {
    board.drop(Tetromino.T_SHAPE);
    board.tick();
    board.rotateBlock("right");
    for (let i = 0; i < 4; i++) board.moveBlockLeft();
    expect(board.toString()).to.equalShape(
      `..........
       T.........
       TT........
       T.........
       ..........
       ..........`
    );
    board.rotateBlock("left");
    expect(board.toString()).to.equalShape(
      `..........
       .T........
       TTT.......
       ..........
       ..........
       ..........`
    );
    board.rotateBlock("left");
    for (let i = 0; i < 8; i++) board.moveBlockRight();
    expect(board.toString()).to.equalShape(
      `..........
       .........T
       ........TT
       .........T
       ..........
       ..........`
    );
    board.rotateBlock("right");
    expect(board.toString()).to.equalShape(
      `..........
       ........T.
       .......TTT
       ..........
       ..........
       ..........`
    );
  });

  test("a falling I-shape tetromino will wall kick against the edge of the board", () => {
    board.drop(Tetromino.I_SHAPE);
    board.rotateBlock("right");
    for (let i = 0; i < 5; i++) board.moveBlockLeft();
    expect(board.toString()).to.equalShape(
      `I.........
       I.........
       I.........
       I.........
       ..........
       ..........`
    );
    board.rotateBlock("left");
    expect(board.toString()).to.equalShape(
      `..........
       ..........
       IIII......
       ..........
       ..........
       ..........`
    );

    board.rotateBlock("left");
    for (let i = 0; i < 8; i++) board.moveBlockRight();
    expect(board.toString()).to.equalShape(
      `.........I
       .........I
       .........I
       .........I
       ..........
       ..........`
    );
    board.rotateBlock("right");
    expect(board.toString()).to.equalShape(
      `..........
       ..........
       .....IIII.
       ..........
       ..........
       ..........`
    );
  });

  test("a falling T-shape tetromino will wall kick to right against other pieces", () => {
    board.drop(Tetromino.I_SHAPE);
    board.rotateBlock("right");
    for (let i = 0; i < 5; i++) board.moveBlockLeft();
    for (let i = 0; i < 5; i++) board.playerMoveBlockDown();
    board.drop(Tetromino.T_SHAPE);
    board.rotateBlock("right");
    for (let i = 0; i < 3; i++) board.moveBlockLeft();
    board.tick();
    board.rotateBlock("left");
    expect(board.toString()).to.equalShape(
      `..........
       ..T.......
       ITTT......
       I.........
       I.........
       I.........`
    );
  });

  test("a falling T-shape tetromino will wall kick to left against other pieces", () => {
    board.drop(Tetromino.I_SHAPE);
    board.rotateBlock("left");
    for (let i = 0; i < 5; i++) board.moveBlockRight();
    for (let i = 0; i < 5; i++) board.playerMoveBlockDown();
    board.drop(Tetromino.T_SHAPE);
    board.rotateBlock("left");
    for (let i = 0; i < 3; i++) board.moveBlockRight();
    board.tick();
    board.rotateBlock("right");
    expect(board.toString()).to.equalShape(
      `..........
       .......T..
       ......TTTI
       .........I
       .........I
       .........I`
    );
  });

  test("a falling I-shape tetromino will wall kick to right against other pieces", () => {
    board.drop(Tetromino.I_SHAPE);
    board.rotateBlock("right");
    for (let i = 0; i < 5; i++) board.moveBlockLeft();
    for (let i = 0; i < 5; i++) board.playerMoveBlockDown();
    board.drop(Tetromino.I_SHAPE);
    board.rotateBlock("right");
    for (let i = 0; i < 4; i++) board.moveBlockLeft();
    board.tick();
    board.rotateBlock("left");
    expect(board.toString()).to.equalShape(
      `..........
       ..........
       I.........
       IIIII.....
       I.........
       I.........`
    );
  });

  test("a falling I-shape tetromino will wall kick to left against other pieces", () => {
    board.drop(Tetromino.I_SHAPE);
    board.rotateBlock("left");
    for (let i = 0; i < 5; i++) board.moveBlockRight();
    for (let i = 0; i < 5; i++) board.playerMoveBlockDown();
    board.drop(Tetromino.I_SHAPE);
    board.rotateBlock("left");
    for (let i = 0; i < 4; i++) board.moveBlockRight();
    board.tick();
    board.rotateBlock("right");
    expect(board.toString()).to.equalShape(
      `..........
       ..........
       .........I
       ....IIII.I
       .........I
       .........I`
    );
  });
});
