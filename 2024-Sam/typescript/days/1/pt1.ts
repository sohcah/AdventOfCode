import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(/\s+/).map(Number));
const a = input.map((i) => i[0]).sort((a, b) => a - b);
const b = input.map((i) => i[1]).sort((a, b) => a - b);

let distSum = 0;
for (let i = 0; i < a.length; i++) {
  distSum += Math.abs(a[i] - b[i]);
}

output(distSum).forTest(11).forActual(3246517);
