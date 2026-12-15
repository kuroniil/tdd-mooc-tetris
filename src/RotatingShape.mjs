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

  static fromString(string) {
    return new RotatingShape(string);
  }

  toString() {
    let shapeString = "";
    for (let i = 0; i < this.shape.length; i++) {
      for (let j = 0; j < this.shape[0].length; j++) {
        shapeString += this.shape[i][j];
      }
      shapeString += "\n";
    }
    return shapeString;
  }
}
