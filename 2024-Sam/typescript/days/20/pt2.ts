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

const DIST_FROM_END = new Uint16Array(HEIGHT * WIDTH).fill(65_535);
{
  const queue: [number, number, number][] = [[END_ROW, END_COL, 0]];
  while (true) {
    const entry = queue.shift();
    if (!entry) break;
    const [row, col, len] = entry;
    const key = row * WIDTH + col;
    if (input[row]?.[col] !== 0) continue;
    if (DIST_FROM_END[key] !== 65_535) continue;
    DIST_FROM_END[key] = len;

    queue.push([row + 1, col, len + 1]);
    queue.push([row - 1, col, len + 1]);
    queue.push([row, col + 1, len + 1]);
    queue.push([row, col - 1, len + 1]);
  }
}
const DIST_FROM_START = new Uint16Array(HEIGHT * WIDTH).fill(65_535);
{
  const queue: [number, number, number][] = [[START_ROW, START_COL, 0]];
  while (true) {
    const entry = queue.shift();
    if (!entry) break;
    const [row, col, len] = entry;
    const key = row * WIDTH + col;
    if (input[row]?.[col] !== 0) continue;
    if (DIST_FROM_START[key] !== 65_535) continue;
    DIST_FROM_START[key] = len;

    queue.push([row + 1, col, len + 1]);
    queue.push([row - 1, col, len + 1]);
    queue.push([row, col + 1, len + 1]);
    queue.push([row, col - 1, len + 1]);
  }
}

// console.log(DIST_FROM_START);
// console.log(DIST_FROM_END);

const baseDistance = DIST_FROM_END[START_ROW * WIDTH + START_COL];

console.log(baseDistance);

const savings: number[] = [];

for (let startRow = 0; startRow < input.length; startRow++) {
  for (let startCol = 0; startCol < input[0].length; startCol++) {
    const startDist = DIST_FROM_START[startRow * WIDTH + startCol];
    if (startDist === 65_535) continue;
    for (let endRow = 0; endRow < input.length; endRow++) {
      for (let endCol = 0; endCol < input[0].length; endCol++) {
        const endDist = DIST_FROM_END[endRow * WIDTH + endCol];
        if (endDist === 65_535) continue;
        const dist = Math.abs(startRow - endRow) + Math.abs(startCol - endCol);
        if (dist <= 20) {
          const totalDist = startDist + endDist + dist;
          // console.log(totalDist);
          savings.push(baseDistance - totalDist);
          // console.log(startRow, startCol, endRow, endCol, dist);
        }
      }
    }
  }
}

const m = new Map([...savings.countedSet.entries].sort((a, b) => a[0] - b[0]));
console.log(m);

/*
There are 32 cheats that save 50 picoseconds.
There are 31 cheats that save 52 picoseconds.
There are 29 cheats that save 54 picoseconds.
There are 39 cheats that save 56 picoseconds.
There are 25 cheats that save 58 picoseconds.
There are 23 cheats that save 60 picoseconds.
There are 20 cheats that save 62 picoseconds.
There are 19 cheats that save 64 picoseconds.
There are 12 cheats that save 66 picoseconds.
There are 14 cheats that save 68 picoseconds.
There are 12 cheats that save 70 picoseconds.
There are 22 cheats that save 72 picoseconds.
There are 4 cheats that save 74 picoseconds.
There are 3 cheats that save 76 picoseconds.

 */

output(savings.filter((i) => i >= (process.env.AOCTEST ? 64 : 100)).length).forTest(1);
