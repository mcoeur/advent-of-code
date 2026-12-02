import { open } from "node:fs/promises";

const file = await open("./input.txt");

const data = {};

for await (const line of file.readLines()) {
  data[line] = (data[line] || 0) + 1;
}

const orderedData = Object.entries(data).sort(([k1, v1], [k2, v2]) => v1 - v2);
const top3 = orderedData.slice(0, 3).map(([key, value]) => parseInt(key));
const result = top3.reduce((acc, curr) => acc * curr, 1);

console.log(result);
