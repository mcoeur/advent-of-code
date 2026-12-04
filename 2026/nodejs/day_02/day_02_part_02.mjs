import { open } from "node:fs/promises";

const file = await open("./input.txt");
const program = await file.readFile("utf-8");

let sequence = "oygbvr";

// la logique :
// 1. Depuis le point de départ, je trouve la couleur disponible dans le programme qui est la plus lointaine de ma position actuelle
// 2. Ensuite, tant que cette couleur est dispo dans les instructions, je saute à la prochaine (identique), c'est forcément la plus lointaine
// 3. Quand j'ai epuisé cette couleur, je saute à la prochaine couleur (différente) la plus lointaine
// 4. Je Continue sur cette couleur tant qu'elle est disponible
// 5. Repeat.

// Dans les faits, pas besoin de boucler, si je connais la durée d'une séquence et le nombre d'instructions de chaque couleur
// disponible, ce ne sont que des additions/multiplications

let distance = 0;
const programCount = program.split("").reduce((acc, curr) => {
  return {
    ...acc,
    [curr]: (acc[curr] || 0) + 1,
  };
}, {});
let currentColor = "r";
for (let i = sequence.length - 1; i >= 0; i--) {
  const farthestColor = sequence[i];
  const farthestColorCount = programCount[farthestColor] || 0;
  if (farthestColorCount === 0) continue;
  const farthestIndex = sequence.indexOf(farthestColor);
  const currentIndex = sequence.indexOf(currentColor);
  const distanceFromCurrent =
    farthestIndex > currentIndex
      ? farthestIndex - currentIndex
      : sequence.length - currentIndex + farthestIndex;
  distance +=
    distanceFromCurrent + sequence.length * (programCount[farthestColor] - 1);
  currentColor = farthestColor;
}

console.log({ distance });
