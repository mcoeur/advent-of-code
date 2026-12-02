const fs = require("node:fs");

const raw_input = fs.readFileSync("./input_part1.txt", "utf8");
const parsed_input = raw_input.split("\n").map((movement) => {
  const direction = movement.substring(0, 1);
  const value = parseInt(movement.substring(1));
  return direction === "R" ? value : -value;
});

let currentValue = 50;
let landAtZeroCount = 0;
parsed_input.forEach((movement) => {
  const newValue = currentValue + movement;
  if (Math.abs(movement) > 100) {
    landAtZeroCount += Math.abs(Math.floor(newValue / 100));
  } else if (
    newValue === 0 || // land on 0
    (newValue < 0 && currentValue > 0) || // lower than 0
    newValue >= 100 // greater than 99
  ) {
    landAtZeroCount += 1;
  }

  console.log({ currentValue, movement, newValue, landAtZeroCount });
  currentValue = (currentValue + (movement % 100) + 100) % 100;
});

console.log({ currentValue, landAtZeroCount });
