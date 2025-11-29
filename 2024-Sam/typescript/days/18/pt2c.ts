import { output, loadLines } from "aocutils";

const SIZE = process.env.AOCTEST ? 7 : 71;
const ROWS = process.env.AOCTEST ? 12 : 1024;

const input = loadLines().map((i) => i.split(",").map(Number));

const visited = new Uint8Array(SIZE * SIZE).fill(0);

function isBlocked(rows: number) {
  const grid = new Uint8Array(SIZE * SIZE).fill(0);
  for (const [x, y] of input.slice(0, rows)) {
    grid[y * SIZE + x] = 1;
  }

  const queue: [number, number, number[]][] = [[0, 0, []]];
  visited.fill(0);

  const add = (x: number, y: number, len: number[]) => {
    if (y < 0 || y >= SIZE) return;
    if (x < 0 || x >= SIZE) return;
    const key = y * SIZE + x;
    if (grid[key]) return;
    if (visited[key]) return;
    visited[key] = 1;
    queue.push([x, y, len]);
  };

  while (true) {
    const entry = queue.shift();
    if (!entry) break;
    const [x, y, len] = entry;
    if (x === SIZE - 1 && y === SIZE - 1) {
      return false;
    }

    const key = y * SIZE + x;

    const nextLen = [...len, key];
    add(x + 1, y, nextLen);
    add(x - 1, y, nextLen);
    add(x, y + 1, nextLen);
    add(x, y - 1, nextLen);
  }
  return true;
}

let min = ROWS;
let max = input.length - 1;
while (min < max) {
  const mid = Math.ceil((min + max) / 2);
  const blocked = isBlocked(mid);
  if (!blocked) {
    min = mid;
  } else {
    max = mid - 1;
  }
}

output(input[min].join(",")).forTest("6,1").forActual("30,12");
