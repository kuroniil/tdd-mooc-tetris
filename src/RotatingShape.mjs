export class RotatingShape {
  constructor(string) {
    this.string = string.replaceAll(" ", "") + "\n";
  }

  static fromString(string) {
    return new RotatingShape(string);
  }

  toString() {
    return this.string;
  }
}
