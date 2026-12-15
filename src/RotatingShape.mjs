export class RotatingShape {
  constructor(string) {
    this.string = string.replaceAll(" ", "") + "\n";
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
  }

  static fromString(string) {
    return new RotatingShape(string);
  }

  toString() {
    return this.string;
  }
}
