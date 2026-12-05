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
    if (
      lines[i][j] === "#" &&
      lines[i + squareSize][j] === "#" &&
      lines[i][j + squareSize] === "#" &&
      lines[i + squareSize][j + squareSize] === "#"
    ) {
      console.log("Found square !", { i, j, squareSize });
      squareCounter++;
    }
    squareSize++;
  }
  return squareCounter;
}
