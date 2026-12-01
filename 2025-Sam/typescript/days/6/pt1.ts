import { output, loadLines } from "aocutils";

const input = loadLines().map(i => i.trim().split(/\s+/g));
console.log(input);

let sum = 0;
for (let i = 0; i < input[0].length; i++) {
  sum += input.slice(0, -1).map(j=> Number(j[i])).reduce((a, b) => input.at(-1)![i] === "*" ? a * b : a + b);
}

output(sum).forTest(4277556).forActual(4719804927602);
