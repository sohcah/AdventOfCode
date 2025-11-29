import { output, loadTrimmed } from "aocutils";
import nerdamer from "nerdamer-prime/all";

console.log(nerdamer);

const A = nerdamer.solve("ax * A + bx * B = px", "A").text().slice(1, -1);
console.log(A);
const B = nerdamer.solve(`ay * (${A}) + by * B = py`, "B").text().slice(1, -1);
console.log(B);

// console.log(nerdamer.solveEquations(['ax * A + bx * B = px', 'ay * A + by * B = py']))

const input = loadTrimmed()
  .split("\n\n")
  .map((i) => i.split("\n").map((j) => [...j.match(/\d+/g)!].map((i) => parseInt(i))));

let sum = 0;
for (let [[ax, ay], [bx, by], [px, py]] of input) {
  px += 10000000000000;
  py += 10000000000000;
  const b = Number(
    nerdamer(B, {
      ax,
      ay,
      bx,
      by,
      px,
      py,
    }).evaluate()
  );
  const a = Number(
    nerdamer(A, {
      ax,
      ay,
      bx,
      by,
      px,
      py,
      B: b,
    }).evaluate()
  );
  if (a % 1 === 0 && b % 1 === 0) sum += a * 3 + b;
}

output(sum).forTest(875318608908).forActual(107824497933339);
