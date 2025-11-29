import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(""));

const WORD = ["M", "A", "S"];

function dir(y: number, x: number, mY: number, mX: number) {
  const pairs = [];
  for (let d = -1; d <= 1; d++) {
    if (input[y + d * mY]?.[x + d * mX] !== WORD[d + 1]) return [];
    pairs.push(`${y + d * mY},${x + d * mX}`);
  }
  return pairs;
}

let pairsCount = 0;

for (let y = 0; y < input.length; y++) {
  for (let x = 0; x < input[y].length; x++) {
    const pairs = [];
    pairs.push(...dir(y, x, 1, 1));
    pairs.push(...dir(y, x, 1, -1));
    pairs.push(...dir(y, x, -1, 1));
    pairs.push(...dir(y, x, -1, -1));
    if (pairs.length === 6) pairsCount++;
  }
}

// console.log(coordPairs);

output(pairsCount).forTest(9).forActual(1877);
