import { output, loadTrimmed } from "aocutils";
import nerdamer from "nerdamer-prime/all";

const A = nerdamer("ax * A + bx * B = px").solveFor("A");
const B = nerdamer(`ay * A + by * B = py`).evaluate({ A }).solveFor("B");
const aFn = nerdamer(A).buildFunction("ax,ay,bx,by,px,py,B".split(","));
const bFn = nerdamer(B).buildFunction("ax,ay,bx,by,px,py".split(","));

Number.prototype.intWithin = function (within: number) {
  const round = Math.round(this);
  if (round === this) return round;
  if (Math.abs(round - this) <= within) return round;
  return this;
};

const input = loadTrimmed()
  .split("\n\n")
  .map((i) => i.split("\n").map((j) => [...j.match(/\d+/g)!].map((i) => parseInt(i))));

let sum = 0;
for (let [[ax, ay], [bx, by], [px, py]] of input) {
  px += 10000000000000;
  py += 10000000000000;

  const b = bFn(ax, ay, bx, by, px, py).intWithin(0.001);
  const a = aFn(ax, ay, bx, by, px, py, b).intWithin(0.001);
  if (a % 1 === 0 && b % 1 === 0) sum += a * 3 + b;
}

output(sum).forTest(875318608908).forActual(107824497933339);
