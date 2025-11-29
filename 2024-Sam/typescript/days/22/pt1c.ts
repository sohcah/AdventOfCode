import { output, loadLines } from "aocutils";

const input = loadLines().map(Number);

let sum = 0;
for (const line of input) {
  let score = line;
  for (let i = 0; i < 2000; i++) {
    score = score ^ ((score & 262143) << 6);
    score = score ^ (score >> 5);
    score = score ^ ((score & 8191) << 11);
  }
  sum += score;
}

output(Number(sum)).forTest(37327623).forActual(14622549304);
