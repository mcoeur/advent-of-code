import { readFile } from "node:fs/promises";

const data = await readFile("./inputs/input.txt", { encoding: "utf8" });
const lines = data.split("\n");

const mapSize = lines.length;
let counter = 0;
for (let i = 0; i < mapSize; i++) {
  for (let j = 0; j < mapSize; j++) {
    counter += lookForSquares(i, j, mapSize);
  }
}

console.log({ counter });

function lookForSquares(i, j, mapSize) {
  let squareCounter = 0;
  let squareSize = 1;
  while (i + squareSize < mapSize && j + squareSize < mapSize) {
    for (let rotate = 0; rotate < squareSize; rotate++) {
      if (
        lines[i][j + rotate] === "#" && // top left
        lines[i + squareSize - rotate][j] === "#" && // bottom left
        lines[i + rotate][j + squareSize] === "#" && // top right
        lines[i + squareSize][j + squareSize - rotate] === "#" // bottom right
      ) {
        console.log("Found square !", { i, j, squareSize, rotate });
        squareCounter++;
      }
    }

    squareSize++;
  }
  return squareCounter;
}
