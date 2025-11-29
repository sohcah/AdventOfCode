import {output, loadLines, ArraySet} from "aocutils";

const input = loadLines().map((i) => i.split(""));

const height = input.length;
const width = input[0].length;

const startY = input.findIndex((i) => i.includes("^"));
const startX = input[startY].indexOf("^");

const blocks = new ArraySet(width * height);
for (let x = 0; x < width; x++) {
  for (let y = 0; y < height; y++) {
    if (input[y][x] === "#") blocks.add(x * height + y);
  }
}

const possibleBlocks = new Map<string, [number, number, number]>();
{
  let x = startX;
  let y = startY;
  let dir = 0;
  while (x >= 0 && x < width && y >= 0 && y < height) {
    const origPos = [x, y];
    switch (dir) {
      case 0:
        y--;
        break;
      case 1:
        x++;
        break;
      case 2:
        y++;
        break;
      case 3:
        x--;
        break;
    }
    if (!(x >= 0 && x < width && y >= 0 && y < height)) break;
    if (!possibleBlocks.has(`${x},${y}`))
      possibleBlocks.set(`${x},${y}`, [origPos[0], origPos[1], dir]);
    if (blocks.has(x * height + y)) {
      y = origPos[1];
      x = origPos[0];
      dir++;
      if (dir === 4) dir = 0;
    }
  }
}

let timeLoop = 0;

console.log(possibleBlocks.size);
const start = performance.now();
const visited = new ArraySet(width * height * 4);
for (const [block, [startX, startY, startDir]] of possibleBlocks) {
  const [blockX, blockY] = block.split(",").map(Number);
  if (input[blockY][blockX] === "^") continue;

  const k = blockX * height + blockY;
  if (blocks.has(k)) continue;
  blocks.add(k);

  visited.clear();
  let x = startX;
  let y = startY;
  let dir = startDir;

  while (x >= 0 && x < width && y >= 0 && y < height) {
    const origX = x;
    const origY = y;
    switch (dir) {
      case 0:
        y--;
        break;
      case 1:
        x++;
        break;
      case 2:
        y++;
        break;
      case 3:
        x--;
        break;
    }
    if (x < 0 || x >= width || y < 0 || y >= height) break;
    if (blocks.has(x * height + y)) {
      const key = x * height * 4 + y * 4 + dir;
      if (visited.has(key)) {
        timeLoop++;
        break;
      }
      visited.add(key);
      y = origY;
      x = origX;
      dir = (dir + 1) & 3;
    }
  }

  blocks.delete(k);
}
console.log(performance.now() - start);

output(timeLoop).forTest(6).forActual(2022);
