import { p, load, output, loadLines } from "aocutils";

const input = loadLines().map(i => i.split(""));

const height = input.length;
const width = input[0].length;
// console.log(input);

const startY = input.findIndex(i => i.includes("^"));
const startX = input[startY].indexOf("^");

let timeLoop = 0;

for (let blockX = 0; blockX < width; blockX++) {
  console.log(blockX, width);
  for (let blockY = 0; blockY < height; blockY++) {
    if (input[blockY][blockX] === "#") continue;
    if (input[blockY][blockX] === "^") continue;
    const visited = new Set<string>();
    let x = startX;
    let y = startY;
    let dir = 0;
    while (x >= 0 && x < width && y >= 0 && y < height) {
      const key = `${x},${y},${dir % 4}`;
      if (visited.has(key)) {
        timeLoop++;
        break;
      }
      visited.add(key);
      const origPos = [x, y];
      switch (dir % 4) {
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
      if (!input[y]?.[x]) break;
      if (input[y][x] === "#" || (blockX === x && blockY === y)) {
        y = origPos[1];
        x = origPos[0];
        dir++;
      }
    }
  }
}

output(timeLoop).forTest(6);
// 2023 was original answer
