import { open } from "node:fs/promises";

const file = await open("./input.txt");
const program = await file.readFile("utf-8");
const programLength = program.length;

let sequence = "";

for (let i = 0; i < programLength; i++) sequence += "roygbv";

let distance = 0;
let currentColor = sequence[0];
for (let i = 0; i < programLength; i++) {
  const nextColor = program[i];
  distance++; // move at least one step ahead;
  while (sequence[distance] !== nextColor) {
    distance++;
  }
  currentColor = nextColor;
}

console.log({ distance });
