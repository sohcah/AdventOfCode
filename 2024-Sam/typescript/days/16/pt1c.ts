import { output, loadLines } from "aocutils";
import { PriorityQueue } from "@datastructures-js/priority-queue";

const rawGrid = loadLines().map((i) => i.split(""));

const HEIGHT = rawGrid.length;
const WIDTH = rawGrid[0].length;

const START_ROW = rawGrid.findIndex((i) => i.includes("S"));
const START_COL = rawGrid[START_ROW].indexOf("S");
const END_ROW = rawGrid.findIndex((i) => i.includes("E"));
const END_COL = rawGrid[END_ROW].indexOf("E");

const grid = new Uint32Array(HEIGHT * WIDTH * 4).fill(0);
for (let r = 0; r < HEIGHT; r++) {
  for (let c = 0; c < WIDTH; c++) {
    if (rawGrid[r][c] === "#") continue;
    for (let d = 0; d < 4; d++) grid[r * WIDTH * 4 + c * 4 + d] = 2 ** 32 - 1;
  }
}

const INITIAL_QUEUE = [{ row: START_ROW, col: START_COL, rotation: 0, score: 0 }];
const queue = new PriorityQueue((a, b) => a.score - b.score, INITIAL_QUEUE);

let minScore = Infinity;

function getNextMove(row: number, col: number, rotation: number) {
  let mc = 0;
  let mr = 0;
  switch (rotation) {
    case 0:
      mc = 1;
      break;
    case 2:
      mc = -1;
      break;
    case 1:
      mr = 1;
      break;
    case 3:
      mr = -1;
      break;
    default:
      throw new Error(`aaaaa: '${rotation}'`);
  }
  return [row + mr, col + mc];
}

function addToQueue(path: (typeof INITIAL_QUEUE)[number]) {
  const key = (path.row * WIDTH + path.col) * 4 + path.rotation;
  if (grid[key] <= path.score) return;
  grid[key] = path.score;
  queue.push(path);
}

const start = performance.now();
const counts = new Uint8Array(WIDTH * HEIGHT).fill(0);
while (true) {
  const path = queue.pop();
  if (!path) break;
  if (path.score > minScore) break;
  counts[path.row * WIDTH + path.col]++;

  if (path.row === END_ROW && path.col === END_COL) {
    minScore = path.score;
    break;
  }
  const [newRow, newCol] = getNextMove(path.row, path.col, path.rotation);
  addToQueue({
    row: newRow,
    col: newCol,
    rotation: path.rotation,
    score: path.score + 1,
  });
  const rightMove = getNextMove(path.row, path.col, (path.rotation + 1) % 4);
  addToQueue({
    row: rightMove[0],
    col: rightMove[1],
    rotation: (path.rotation + 1) % 4,
    score: path.score + 1001,
  });
  const leftMove = getNextMove(path.row, path.col, (path.rotation + 3) % 4);
  addToQueue({
    row: leftMove[0],
    col: leftMove[1],
    rotation: (path.rotation + 3) % 4,
    score: path.score + 1001,
  });
}
console.log(
  performance.now() - start,
  counts
    .entries()
    .filter((i) => i[1])
    .toArray().length
);

output(minScore).forTest(11048).forActual(102488);
