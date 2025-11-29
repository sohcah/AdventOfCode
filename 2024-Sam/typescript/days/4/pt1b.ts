import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(""));

const WORD = ["X", "M", "A", "S"];

function dir(y: number, x: number, mY: number, mX: number) {
  for (let d = 0; d < 4; d++) {
    if (input[y + d * mY]?.[x + d * mX] !== WORD[d]) return false;
  }
  return true;
}

let count = 0;
for (let y = 0; y < input.length; y++) {
  for (let x = 0; x < input[y].length; x++) {
    if (input[y][x] !== "X") continue;
    if (dir(y, x, 1, 0)) count++;
    if (dir(y, x, -1, 0)) count++;
    if (dir(y, x, 0, 1)) count++;
    if (dir(y, x, 0, -1)) count++;
    if (dir(y, x, 1, 1)) count++;
    if (dir(y, x, 1, -1)) count++;
    if (dir(y, x, -1, 1)) count++;
    if (dir(y, x, -1, -1)) count++;
  }
}

output(count).forTest(18).forActual(2462);
