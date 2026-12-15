export class RotatingShape {
  constructor(string) {
    let initialString = string.replaceAll(" ", "") + "\n";
    this.shape = this.initializeShape(initialString);
    this.string = initialString;
  }

  initializeShape(string) {
    const shape = [];
    let row = [];
    for (const char of string) {
      if (char === "\n") {
        shape.push(row);
        row = [];
      } else row.push(char);
    }
    return shape;
  }

  static fromShape(shape) {
    const instance = Object.create(RotatingShape.prototype);
    instance.shape = shape.map((row) => [...row]);
    return instance;
  }

  static fromString(string) {
    return new RotatingShape(string);
  }

  toString() {
    let shapeString = "";
    for (let i = 0; i < this.shape[0].length; i++) {
      for (let j = 0; j < this.shape.length; j++) {
        shapeString += this.shape[i][j];
      }
      shapeString += "\n";
    }
    return shapeString;
  }

  rotateRight() {
    const newShape = [];
    for (let i = 0; i < this.shape[0].length; i++) {
      const row = [];
      for (let j = this.shape.length - 1; j >= 0; j--) row.push(this.shape[j][i]);
      newShape.push(row);
    }
    return RotatingShape.fromShape(newShape);
  }

  rotateLeft() {
    const newShape = [];
    for (let i = this.shape[0].length - 1; i >= 0; i--) {
      const row = [];
      for (let j = 0; j < this.shape.length; j++) row.push(this.shape[j][i]);
      newShape.push(row);
    }
    return RotatingShape.fromShape(newShape);
  }
}
