import { output, loadLines } from "aocutils";

const input = loadLines().map(BigInt);
console.log(input);

let sum = 0n;
for (const line of input) {
  let score = line;
  for (let i = 0; i < 2000; i++) {
    score = (score ^ (score * 64n)) % 16777216n;
    score = (score ^ (score / 32n)) % 16777216n;
    score = (score ^ (score * 2048n)) % 16777216n;
  }
  console.log(line, score);
  sum += score;
}

output(Number(sum)).forTest(37327623);
