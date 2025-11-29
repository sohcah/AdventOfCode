import { output, loadLines } from "aocutils";
import { writeFileSync } from "fs";

const input = loadLines().map((i) => i.split(" ").map((j) => j.slice(2).split(",").map(Number)));
console.log(input);

const WIDTH = process.env.AOCTEST ? 11 : 101;
const HEIGHT = process.env.AOCTEST ? 7 : 103;
const MID_X = (WIDTH - 1) / 2;
const MID_Y = (HEIGHT - 1) / 2;
console.log(WIDTH);

console.log(MID_X, MID_Y, WIDTH, HEIGHT);

const quadrants = [0, 0, 0, 0];

const COUNT = 10000;

const positionsPerIter: number[][][] = new Array(COUNT)
  .fill(0)
  .map(() => new Array(HEIGHT).fill(0).map(() => new Array(WIDTH).fill(0)));

for (const [pos, vel] of input) {
  if (vel[0] < 0) vel[0] = vel[0] + WIDTH;
  if (vel[1] < 0) vel[1] = vel[1] + HEIGHT;
  // console.log(pos, vel);
  let [x, y] = pos;
  for (let i = 0; i < COUNT; i++) {
    x = (x + vel[0]) % WIDTH;
    y = (y + vel[1]) % HEIGHT;
    positionsPerIter[i][y][x]++;
  }
  if (x < MID_X) {
    if (y < MID_Y) {
      quadrants[0]++;
    } else if (y > MID_Y) {
      quadrants[1]++;
    }
  } else if (x > MID_X) {
    if (y < MID_Y) {
      quadrants[2]++;
    } else if (y > MID_Y) {
      quadrants[3]++;
    }
  }
  // console.log(x, y);
}

let outFile = "";
let index = 0;
for (const iter of positionsPerIter) {
  let anom = false;
  let inRow = 0;
  outFile += `${++index}\n`;
  for (const row of iter) {
    for (const col of row) {
      if (!col) inRow = 0;
      if (col) inRow++;
      if (inRow > 10) anom = true;
      outFile += `${col ? "#" : " "}`;
    }
    outFile += "\n";
  }
  outFile += "\n".repeat(10);
  if (anom)console.log("anom", index);
}
writeFileSync("out2.txt", outFile);

console.log(quadrants);

output(quadrants.product).forTest(12);
