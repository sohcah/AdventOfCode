import { output, loadTrimmed } from "aocutils";
import nerdamer from "nerdamer-prime/all";

const input = loadTrimmed()
  .split("\n\n")
  .map((i) => i.split("\n").map((j) => [...j.match(/\d+/g)!].map((i) => parseInt(i))));

let sum = 0;
for (const [[ax, ay], [bx, by], [px, py]] of input) {
  const { A: a, B: b } = Object.fromEntries(
    nerdamer.solveEquations([
      `${ax} * A + ${bx} * B = ${px + 10000000000000}`,
      `${ay} * A + ${by} * B = ${py + 10000000000000}`,
    ])
  );
  if (a % 1 === 0 && b % 1 === 0) sum += a * 3 + b;
}

output(sum).forTest(875318608908).forActual(107824497933339);
