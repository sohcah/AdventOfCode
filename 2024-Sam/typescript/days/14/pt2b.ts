import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(" ").map((j) => j.slice(2).split(",").map(Number)));
// console.log(input);

const WIDTH = process.env.AOCTEST ? 11 : 101;
const HEIGHT = process.env.AOCTEST ? 7 : 103;

for (const [, vel] of input) {
  if (vel[0] < 0) vel[0] = vel[0] + WIDTH;
  if (vel[1] < 0) vel[1] = vel[1] + HEIGHT;
}

const COUNT = 8179;

let answer = COUNT;

const positions = new Array(HEIGHT).fill(0).map(() => new Array(WIDTH).fill(false));
outer: for (let i = 0; i < COUNT; i++) {
  positions.every((i) => i.fill(false));
  for (const [pos, vel] of input) {
    pos[0] = (pos[0] + vel[0]) % WIDTH;
    pos[1] = (pos[1] + vel[1]) % HEIGHT;
    positions[pos[1]][pos[0]] = true;
  }
  for (let y = 0; y < HEIGHT; y++) {
    let inRow = 0;
    for (let x = 0; x < WIDTH; x++) {
      if (positions[y][x]) {
        inRow++;
      } else {
        inRow = 0;
      }
      if (inRow > 10) {
        answer = i + 1;
        break outer;
      }
    }
  }
}

if (!answer) throw new Error(`No answer found after ${COUNT} iterations`);

output(answer!).forTest(12);
