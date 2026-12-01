import { output, loadLines } from "aocutils";

const input = loadLines().map(i => i.split(",").map(Number));
console.log(input);

let ans = 0;

for (let i = 0; i < input.length; i++) {
  const a = input[i];
  for (let j = i + 1; j < input.length; j++) {
    const b = input[j];
    const area = (Math.abs(b[0] - a[0]) + 1) * (Math.abs(b[1] - a[1]) + 1);
    if (area > ans) ans = area;
  }
}

output(ans).forTest(50).forActual(4782268188);
