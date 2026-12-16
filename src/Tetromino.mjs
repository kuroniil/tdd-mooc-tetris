import { RotatingShape } from "./RotatingShape.mjs";

export class Tetromino {
  constructor(string, currentOrientation, orientationCount) {
    let initialString = string.replaceAll(" ", "");
    this.string = initialString;
    this.orientations = [];
    this.shape = this.initializeTetromino(initialString);
    this.currentOrientation = (currentOrientation + orientationCount) % orientationCount;
    this.orientationCount = orientationCount;
  }
  initializeTetromino(string) {
    const rotatingShape = RotatingShape.fromString(string);
    this.orientations = [
      rotatingShape.shape,
      rotatingShape.rotateRight(),
      rotatingShape.rotateRight().rotateRight(),
      rotatingShape.rotateRight().rotateRight().rotateRight(),
    ].slice(0, this.orientationCount);
    return rotatingShape.shape;
  }

  toString() {
    let shapeString = "";
    for (let i = 0; i < this.shape[0].length; i++) {
      for (let j = 0; j < this.shape[0].length; j++) {
        shapeString += this.shape[i][j];
      }
      shapeString += "\n";
    }
    return shapeString;
  }

  static fromShape(shape, currentOrientation, orientationCount) {
    const instance = Object.create(Tetromino.prototype);
    instance.shape = shape.map((row) => [...row]);
    const orientations = [];
    instance.currentOrientation = currentOrientation;
    return instance;
  }

  rotateRight() {
    const newShape = [];
    for (let i = 0; i < this.shape[0].length; i++) {
      const row = [];
      for (let j = this.shape.length - 1; j >= 0; j--) row.push(this.shape[j][i]);
      newShape.push(row);
    }
    return Tetromino.fromShape(newShape);
  }

  rotateLeft() {
    return this.rotateRight().rotateRight().rotateRight();
  }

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
}
