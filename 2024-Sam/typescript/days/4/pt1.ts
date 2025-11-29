import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(""));

const coordPairs: string[] = [];
const WORD = ["X", "M", "A", "S"];

function dir(y: number, x: number, mY: number, mX: number) {
  const pairs = [];
  for (let d = 0; d < 4; d++) {
    if (input[y + d * mY]?.[x + d * mX] !== WORD[d]) return [];
    pairs.push(`${y + d * mY},${x + d * mX}`);
  }
  return pairs;
}

for (let y = 0; y < input.length; y++) {
  for (let x = 0; x < input[y].length; x++) {
    coordPairs.push(...dir(y, x, 1, 0));
    coordPairs.push(...dir(y, x, -1, 0));
    coordPairs.push(...dir(y, x, 0, 1));
    coordPairs.push(...dir(y, x, 0, -1));
    coordPairs.push(...dir(y, x, 1, 1));
    coordPairs.push(...dir(y, x, 1, -1));
    coordPairs.push(...dir(y, x, -1, 1));
    coordPairs.push(...dir(y, x, -1, -1));
  }
}

output(coordPairs.length / 4)
  .forTest(18)
  .forActual(2462);
