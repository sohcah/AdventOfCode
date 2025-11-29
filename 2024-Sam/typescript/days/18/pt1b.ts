import { output, loadLines } from "aocutils";

const SIZE = process.env.AOCTEST ? 7 : 71;
const ROWS = process.env.AOCTEST ? 12 : 1024;

const input = loadLines()
  .map((i) => i.split(",").map(Number))
  .slice(0, ROWS);

const grid = new Uint8Array(SIZE * SIZE).fill(0);
for (const [x, y] of input) {
  grid[y * SIZE + x] = 1;
}

let minLen = 0;

const visited = new Uint8Array(SIZE * SIZE).fill(0);
const queue: [number, number, number][] = [[0, 0, 0]];
while (true) {
  // console.log(queue)
  const entry = queue.shift();
  if (!entry) break;
  const [x, y, len] = entry;
  // console.log(x, y, len.length);
  if (x === SIZE - 1 && y === SIZE - 1) {
    minLen = len;
    break;
  }
  if (y < 0 || y >= SIZE) continue;
  if (x < 0 || x >= SIZE) continue;
  const key = y * SIZE + x;
  if (visited[key]) continue;
  visited[key] = 1;
  if (grid[key]) continue;

  queue.push([x + 1, y, len + 1]);
  queue.push([x - 1, y, len + 1]);
  queue.push([x, y + 1, len + 1]);
  queue.push([x, y - 1, len + 1]);
}

output(minLen).forTest(22).forActual(374);
