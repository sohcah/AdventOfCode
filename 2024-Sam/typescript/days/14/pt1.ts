import { output, loadLines } from "aocutils";

const input = loadLines().map(i => i.split(" ").map(j => j.slice(2).split(",").map(Number)));
// console.log(input);

const WIDTH = process.env.AOCTEST ? 11 : 101;
const HEIGHT = process.env.AOCTEST ? 7 : 103;
const MID_X = (WIDTH - 1) / 2;
const MID_Y = (HEIGHT - 1) / 2;
// console.log(WIDTH);

// console.log(MID_X, MID_Y, WIDTH, HEIGHT)

const quadrants = [0, 0, 0, 0];

for (const [pos, vel] of input) {
  if (vel[0] < 0) vel[0] = vel[0] + WIDTH;
  if (vel[1] < 0) vel[1] = vel[1] + HEIGHT;
  // console.log(pos, vel);
  let [x, y] = pos;
  for (let i = 0; i < 100; i++) {
    x = (x + vel[0]) % WIDTH;
    y = (y + vel[1]) % HEIGHT;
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

// console.log(quadrants);

output(quadrants.product).forTest(12).forActual(232253028);
