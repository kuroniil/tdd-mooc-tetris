export class Tetromino {
  constructor(string) {
    let initialString = string.replaceAll(" ", "") + "\n";
    this.string = initialString;
  }
  initializeTetromino(string) {
    const shape = [];
    for (const char of string) {
      if (char === "\n") {
        shape.push(row);
        row = [];
      } else row.push(char);
    }
    return shape;
  }

  toString() {
    return this.string;
  }

  static T_SHAPE = new Tetromino(
    `.T.
       TTT
       ...`
  );
}
