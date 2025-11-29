import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(" ").map((j) => j.slice(2).split(",").map(Number)));

const WIDTH = process.env.AOCTEST ? 11 : 101;
const HEIGHT = process.env.AOCTEST ? 7 : 103;
const IN_ROW = process.env.AOCTEST ? 3 : 10;

for (const [, vel] of input) {
  if (vel[0] < 0) vel[0] = vel[0] + WIDTH;
  if (vel[1] < 0) vel[1] = vel[1] + HEIGHT;
}

const COUNT = 100_000;

let answer = COUNT;

const positions = new Uint8Array(WIDTH * HEIGHT);
outer: for (let i = 0; i < COUNT; i++) {
  positions.fill(0);
  for (const [pos, vel] of input) {
    pos[0] = (pos[0] + vel[0]) % WIDTH;
    pos[1] = (pos[1] + vel[1]) % HEIGHT;
    positions[pos[1] * WIDTH + pos[0]] = 1;
  }
  for (let y = 0; y < HEIGHT; y++) {
    let inRow = 0;
    for (let x = 0; x < WIDTH; x++) {
      if (positions[y * WIDTH + x] === 1) {
        inRow++;
      } else {
        inRow = 0;
      }
      if (inRow > IN_ROW) {
        answer = i + 1;
        break outer;
      }
    }
  }
}

if (!answer) throw new Error(`No answer found after ${COUNT} iterations`);

output(answer!).forTest(12).forActual(8179);
