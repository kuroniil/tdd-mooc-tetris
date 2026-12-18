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
      `..........
       .....I....
       .....I....
       .....I....
       .....I....
       ..........`
    );
  });
});
