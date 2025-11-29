import { output, loadLines, loadTrimmed } from "aocutils";

const input = loadTrimmed()
  .split("\n\n")
  .map((i) => i.split("\n").map((j) => [...j.match(/\d+/g)!].map((i) => parseInt(i))));
console.log(input);

let sum = 0;
for (const [a, b, prize] of input) {
  let min = Infinity;
  for (let aCount = 0; aCount <= 100; aCount++) {
    const leftB = (prize[0] - a[0] * aCount) / b[0];
    const rightB = (prize[1] - a[1] * aCount) / b[1];
    if (leftB !== rightB) continue;
    if (Math.floor(leftB) !== leftB) continue;
    if (leftB > 100) continue;
    min = Math.min(min, aCount * 3 + leftB);
  }
  if (min !== Infinity) sum += min;
  // console.log(min);
}

output(sum).forTest(480).forActual(26299);
