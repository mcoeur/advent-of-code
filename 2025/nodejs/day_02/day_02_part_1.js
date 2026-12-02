const fs = require("node:fs");

const raw_input = fs.readFileSync("./input_part1.txt", "utf8");
const parsed_input = raw_input.split(",").map((range) => {
  const [start, end] = range.split("-");
  return { start: parseInt(start), end: parseInt(end) };
});

console.log(parsed_input);

const invalid_ids = [];

parsed_input.forEach((range) => {
  for (i = range.start; i <= range.end; i++) {
    const value = i.toString();
    if (value.length % 2 !== 0)
      // length is odd, pattern cannot be repeated twice
      continue;
    const half_length = value.length / 2;
    for (j = 0; j < half_length; j++) {
      if (value[j] !== value[j + half_length]) break;
      if (j === half_length - 1) {
        invalid_ids.push(i);
        console.log("found invalid id : " + value);
      }
    }
  }
});

console.log({ invalid_ids });
const sum = invalid_ids.reduce((value, total) => total + value, 0);
console.log({ sum });
