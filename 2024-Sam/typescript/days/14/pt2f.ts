import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(" ").map((j) => j.slice(2).split(",").map(Number)));

const WIDTH = process.env.AOCTEST ? 11 : 101;
const HEIGHT = process.env.AOCTEST ? 7 : 103;

for (const [, vel] of input) {
  if (vel[0] < 0) vel[0] = vel[0] + WIDTH;
  if (vel[1] < 0) vel[1] = vel[1] + HEIGHT;
}

const COUNT = 100_000;

let answer = COUNT;

const positions = new Uint8Array(WIDTH * HEIGHT);
for (let j = 1; j <= COUNT; j++) {
  positions.fill(0);
  let isAnswer = true;
  for (const i of input) {
    const x = (i[0][0] + i[1][0] * j) % WIDTH;
    const y = (i[0][1] + i[1][1] * j) % HEIGHT;
    // Based on heuristic by markflorkowski
    if (isAnswer && positions[y * WIDTH + x]++ === 1) {
      isAnswer = false;
      break;
    }
  }
  if (isAnswer) {
    answer = j;
    break;
  }
}

if (!answer) throw new Error(`No answer found after ${COUNT} iterations`);

output(answer!).forTest(12).forActual(8179);
