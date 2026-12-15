export class RotatingShape {
  constructor(string) {
    this.string = string.replaceAll(" ", "") + "\n";
    this.shape = this.initializeShape();
  }
  initializeShape() {
    const shape = [];
    let row = [];
    for (const char of this.string) {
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
    console.log(this.shape);
    return this.string;
  }
}
