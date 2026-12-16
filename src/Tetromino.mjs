export class Tetromino {
  constructor(string) {
    let initialString = string.replaceAll(" ", "") + "\n";
    this.string = initialString;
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
