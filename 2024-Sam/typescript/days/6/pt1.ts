import { p, load, output, loadLines } from "aocutils";

const input = loadLines().map(i => i.split(""));

const height = input.length;
const width = input[0].length;
// console.log(input);

const startY = input.findIndex(i => i.includes("^"));
const startX = input[startY].indexOf("^");

let x = startX;
let y = startY;
let dir = 0;
const visited = new Set<string>();
while (x >= 0 && x < width && y >= 0 && y < height) {
  visited.add(`${x},${y}`);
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
  if (input[y][x] === "#") {
    y = origPos[1];
    x = origPos[0];
    dir++;
  }
}

output(visited.size).forTest(41).forActual(5409);
