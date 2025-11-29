import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(""));

const WORD = ["M", "A", "S"];

function dir(y: number, x: number, mY: number, mX: number) {
  for (let d = -1; d <= 1; d++) {
    if (input[y + d * mY]?.[x + d * mX] !== WORD[d + 1]) return false;
  }
  return true;
}

let pairsCount = 0;

for (let y = 1; y < input.length - 1; y++) {
  for (let x = 1; x < input[y].length - 1; x++) {
    if (input[y][x] !== "A") continue;
    if (!dir(y, x, 1, 1) && !dir(y, x, -1, -1)) continue;
    if (!dir(y, x, -1, 1) && !dir(y, x, 1, -1)) continue;
    pairsCount++;
  }
}

output(pairsCount).forTest(9).forActual(1877);
