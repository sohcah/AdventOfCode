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
for (let r = 0; r < HEIGHT; r++)
  for (let c = 0; c < WIDTH; c++)
    for (let d = 0; d < 4; d++)
      grid[r * WIDTH * 4 + c * 4 + d] = rawGrid[r][c] === "#" ? 0 : 2 ** 32 - 1;
const INITIAL_QUEUE = [{ row: START_ROW, col: START_COL, rotation: 0, score: 0 }];
type P = (typeof INITIAL_QUEUE)[number];
const queue = new PriorityQueue((a, b) => a.score - b.score, INITIAL_QUEUE);
let minScore = Infinity;
function getNextMove(row: number, col: number, rotation: number) {
  if (rotation === 0) return [row, col + 1, rotation];
  if (rotation === 2) return [row, col - 1, rotation];
  return rotation === 1 ? [row + 1, col, rotation] : [row - 1, col, rotation];
}
const backRoute = new Array(WIDTH * HEIGHT * 4).fill(0).map<number[]>(() => []);
function addToQueue([row, col, rotation]: number[], score: number, fromPath: P) {
  const key = (row * WIDTH + col) * 4 + rotation;
  if (grid[key] < score) return;
  backRoute[key].push((fromPath.row * WIDTH + fromPath.col) * 4 + fromPath.rotation);
  if (grid[key] === score) return;
  grid[key] = score;
  queue.push({ row, col, rotation, score });
}
// eslint-disable-next-line no-constant-condition
while (true) {
  const path = queue.pop();
  if (!path || path.score > minScore) break;
  if (path.row === END_ROW && path.col === END_COL) {
    minScore = path.score;
    continue;
  }
  addToQueue(getNextMove(path.row, path.col, path.rotation), path.score + 1, path);
  addToQueue(getNextMove(path.row, path.col, (path.rotation + 1) % 4), path.score + 1001, path);
  addToQueue(getNextMove(path.row, path.col, (path.rotation + 3) % 4), path.score + 1001, path);
}
const keys = new Array(4).fill(0).map((_, i) => END_ROW * WIDTH * 4 + END_COL * 4 + i);
for (let i = 0; i < keys.length; i++)
  for (const key of backRoute[keys[i]]) if (!keys.includes(key)) keys.push(key);
output(new Set(keys.map((i) => Math.floor(i / 4))).size)
  .forTest(64)
  .forActual(559);
