import { RotatingShape } from "./RotatingShape.mjs";

export class Tetromino {
  static T_SHAPE = new Tetromino(
    `.T.
     TTT
     ...`,
    0,
    4
  );

  static I_SHAPE = new Tetromino(
    `.....
     .....
     IIII.
     .....
     .....`,
    0,
    2
  );

  static O_SHAPE = new Tetromino(
    `.OO
     .OO
     ...`,
    0,
    1
  );

  constructor(string, currentOrientation, orientationCount) {
    let initialString = string.replaceAll(" ", "");
    this.string = initialString;
    this.orientations = [];
    this.orientationCount = orientationCount;
    this.currentOrientation = (currentOrientation + orientationCount) % orientationCount;
    this.shape = this.initializeTetromino(initialString);
  }
  initializeTetromino(string) {
    const rotatingShape = RotatingShape.fromString(string);
    this.orientations = [
      rotatingShape,
      rotatingShape.rotateRight(),
      rotatingShape.rotateRight().rotateRight(),
      rotatingShape.rotateRight().rotateRight().rotateRight(),
    ].slice(0, this.orientationCount);
    return rotatingShape;
  }

  toString() {
    return this.orientation().toString();
  }

  orientation() {
    return this.orientations[this.currentOrientation];
  }

  rotateRight() {
    return new Tetromino(this.string, this.currentOrientation + 1, this.orientationCount);
  }

  rotateLeft() {
    return new Tetromino(this.string, this.currentOrientation - 1, this.orientationCount);
  }
}
