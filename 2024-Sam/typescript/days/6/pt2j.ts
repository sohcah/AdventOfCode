import { output, loadLines, ArraySet } from "aocutils";

const input = loadLines().map((i) => i.split(""));

const height = input.length;
const width = input[0].length;

const H = Math.ceil(Math.log2(input[0].length));

const startY = input.findIndex((i) => i.includes("^"));
const startX = input[startY].indexOf("^");

const blocks = new ArraySet(width << H);
for (let x = 0; x < width; x++) {
  for (let y = 0; y < height; y++) {
    if (input[y][x] === "#") blocks.add((x << H) + y);
  }
}

const possibleBlocks = new Map<number, [number, number, number, number, number]>();

{
  let x = startX;
  let y = startY;

  let dir = 0;
  while (true) {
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
    const k = (x << H) + y;
    if (blocks.has(k)) {
      y = origPos[1];
      x = origPos[0];
      dir++;
      if (dir === 4) dir = 0;
    } else {
      if (!possibleBlocks.has(k)) possibleBlocks.set(k, [x, y, origPos[0], origPos[1], dir]);
    }
  }
}

let timeLoop = [];

console.log(possibleBlocks.size);

const MX = new Int8Array([0, 1, 0, -1]);
const MY = new Int8Array([-1, 0, 1, 0]);

const start = performance.now();
const visited = new ArraySet((width << H) * 4);
for (let [blockX, blockY, x, y, dir] of possibleBlocks.values()) {
  if (blockX === startX && blockY === startY) continue;

  const k = (blockX << H) + blockY;
  blocks.add(k);

  let moveX = MX[dir];
  let moveY = MY[dir];

  visited.clear();

  outer: while (true) {
    let k = (x << H) + y;
    const key = (k << 2) + dir;
    if (visited.has(key)) {
      timeLoop.push([blockX, blockY]);
      break;
    }
    visited.add(key);
    while (true) {
      x += moveX;
      if (x < 0 || x >= width) break outer;
      y += moveY;
      if (y < 0 || y >= height) break outer;
      k += (moveX << H) + moveY;
      if (blocks.has(k)) break;
    }
    y -= moveY;
    x -= moveX;
    dir = (dir + 1) & 3;
    moveX = MX[dir];
    moveY = MY[dir];
  }

  blocks.delete(k);
}
console.log(performance.now() - start);

console.log(timeLoop.map(i => i.join(",")).join(" "));
output(timeLoop.length).forTest(6).forActual(2022);
