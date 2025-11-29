import { output, loadLines } from "aocutils";

const MAX_DISTANCE = 20;

const THRESHOLD = process.env.AOCTEST ? 64 : 100;

const rawInput = loadLines().map((i) => i.split(""));
const input = rawInput.map((r) => r.map((i) => (i === "#" ? 1 : 0)));

const HEIGHT = input.length;
const WIDTH = input[0].length;
const START_ROW = rawInput.findIndex((i) => i.includes("S"));
const START_COL = rawInput[START_ROW].indexOf("S");
const END_ROW = rawInput.findIndex((i) => i.includes("E"));
const END_COL = rawInput[END_ROW].indexOf("E");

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

const baseDistance = DIST_FROM_END[START_ROW * WIDTH + START_COL];

let answer = 0;

for (let startRow = 0; startRow < HEIGHT; startRow++) {
  for (let startCol = 0; startCol < WIDTH; startCol++) {
    const startDist = DIST_FROM_START[startRow * WIDTH + startCol];
    if (startDist === 65_535) continue;
    for (
      let endRow = Math.max(0, startRow - MAX_DISTANCE);
      endRow <= endRow + MAX_DISTANCE && endRow < HEIGHT;
      endRow++
    ) {
      const rowDist = Math.abs(startRow - endRow);
      for (
        let endCol = Math.max(0, startCol - MAX_DISTANCE + rowDist);
        endCol <= startCol + MAX_DISTANCE - rowDist && endCol < WIDTH;
        endCol++
      ) {
        const endDist = DIST_FROM_END[endRow * WIDTH + endCol];
        if (endDist === 65_535) continue;
        const dist = rowDist + Math.abs(startCol - endCol);
        const totalDist = startDist + endDist + dist;
        if (baseDistance - totalDist >= THRESHOLD) {
          answer++;
        }
      }
    }
  }
}

output(answer).forTest(86).forActual(1030809);
