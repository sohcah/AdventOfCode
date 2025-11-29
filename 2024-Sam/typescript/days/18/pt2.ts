import { output, loadLines } from "aocutils";

const SIZE = process.env.AOCTEST ? 7 : 71;
const ROWS = process.env.AOCTEST ? 12 : 1024;

const input = loadLines().map((i) => i.split(",").map(Number));

const grid = new Uint8Array(SIZE * SIZE).fill(0);
for (const [x, y] of input.slice(0, ROWS)) {
  grid[y * SIZE + x] = 1;
}

const visited = new Uint8Array(SIZE * SIZE).fill(0);

let ans = 0;

let lastPath = null;
for (let i = ROWS; i < input.length; i++) {
  const latestKey = input[i][1] * SIZE + input[i][0];
  grid[latestKey] = 1;
  if (!lastPath || lastPath.includes(latestKey)) {
    const queue: [number, number, number[]][] = [[0, 0, []]];
    visited.fill(0);
    lastPath = null;
    while (true) {
      const entry = queue.shift();
      if (!entry) break;
      const [x, y, len] = entry;
      if (x === SIZE - 1 && y === SIZE - 1) {
        lastPath = len;
        break;
      }
      if (y < 0 || y >= SIZE) continue;
      if (x < 0 || x >= SIZE) continue;
      const key = y * SIZE + x;
      if (visited[key]) continue;
      visited[key] = 1;
      if (grid[key]) continue;

      queue.push([x + 1, y, [...len, key]]);
      queue.push([x - 1, y, [...len, key]]);
      queue.push([x, y + 1, [...len, key]]);
      queue.push([x, y - 1, [...len, key]]);
    }
    if (!lastPath) {
      ans = i;
      break;
    }
  }
}

// for (let r = 0; r < SIZE; r++) {
//   let line = "";
//   for (let c = 0; c < SIZE; c++) {
//     line += `${grid[r * SIZE + c] ? "#" : "."}`;
//   }
//   console.log(line);
// }

output(input[ans].join(",")).forTest(1);
