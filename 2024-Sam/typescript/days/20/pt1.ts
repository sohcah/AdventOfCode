import { output, loadLines } from "aocutils";

const rawInput = loadLines().map((i) => i.split(""));
const input = rawInput.map((r) => r.map((i) => (i === "#" ? 1 : 0)));
// console.log(input);

const HEIGHT = input.length;
const WIDTH = input[0].length;
const START_ROW = rawInput.findIndex((i) => i.includes("S"));
const START_COL = rawInput[START_ROW].indexOf("S");
const END_ROW = rawInput.findIndex((i) => i.includes("E"));
const END_COL = rawInput[END_ROW].indexOf("E");

// console.log(input);

function getLen() {
  let minLen = Infinity;
  const visited = new Uint8Array(HEIGHT * WIDTH).fill(0);
  const queue: [number, number, number[]][] = [[START_ROW, START_COL, 0]];
  while (true) {
    const entry = queue.shift();
    if (!entry) break;
    const [row, col, len] = entry;
    if (row === END_ROW && col === END_COL) {
      minLen = len;
      break;
    }
    const key = row * WIDTH + col;
    if (visited[key]) continue;
    visited[key] = 1;
    if (input[row]?.[col] !== 0) continue;

    queue.push([row + 1, col, len + 1]);
    queue.push([row - 1, col, len + 1]);
    queue.push([row, col + 1, len + 1]);
    queue.push([row, col - 1, len + 1]);
  }
  return minLen;
}

const lens = [];
let maxLen = 0;

for (let cheatRow = 0; cheatRow < input.length; cheatRow++) {
  for (let cheatCol = 0; cheatCol < input[0].length; cheatCol++) {
    console.log(cheatRow, cheatCol);
    if (input[cheatRow][cheatCol] === 0) continue;
    input[cheatRow][cheatCol] = 0;
    // console.log(cheatRow, cheatCol);

    const minLen = getLen();

    maxLen = Math.max(maxLen, minLen);
    lens.push(minLen);

    // console.log(minLen);

    input[cheatRow][cheatCol] = 1;
  }
}

const savings = lens.map((i) => maxLen - i);

// console.log(savings.countedSet);

console.log(maxLen);

output(savings.filter((i) => i >= (process.env.AOCTEST ? 64 : 100)).length).forTest(1);
