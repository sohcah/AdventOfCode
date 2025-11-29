import { output, loadTrimmed } from "aocutils";
import child_process from "node:child_process";

const input = loadTrimmed()
  .split("\n\n")
  .map((i) => i.split("\n").map((j) => [...j.match(/\d+/g)!].map((i) => parseInt(i))));
// console.log(input);

/*
ax * A + bx * B = px
ax * A = px - bx * B
A = (px - bx * B) / ax
A = (px / ax) - ((bx / ax) * B)

ay * A + by * B = py

(ay * ((px / ax) - ((bx / ax) * B))) + (by * B) = py
(ay * (px / ax)) - (ay * (bx / ax) * B))) + (by * B) = py
(ay * (px / ax)) + (by * B) - (ay * (bx / ax) * B))) = py
(ay * (px / ax)) + (B * (by - (ay * (bx / ax)))) = py
(B * (by - (ay * (bx / ax)))) = py - (ay * (px / ax))
(B) = (py - (ay * (px / ax))) / ((by - (ay * (bx / ax))))
 */

let sum = 0;
for (let [[ax, ay], [bx, by], [px, py]] of input) {
  px += 10000000000000;
  py += 10000000000000;
  const B = (py - ay * (px / ax)) / (by - ay * (bx / ax));
  const A = (px - bx * B) / ax;
  if (Math.abs(Math.round(A) - A) < 0.001 && Math.abs(Math.round(B) - B) < 0.001) {
    sum += Math.round(A) * 3 + Math.round(B);
  }
}

output(sum).forTest(875318608908).forActual(107824497933339);
