import { output, loadTrimmed } from "aocutils";
import child_process from "node:child_process";

const input = loadTrimmed()
  .split("\n\n")
  .map((i) => i.split("\n").map((j) => [...j.match(/\d+/g)!].map((i) => parseInt(i))));
console.log(input);

let sum = 0;
for (const [a, b, prize] of input) {
  prize[0] += 10000000000000;
  prize[1] += 10000000000000;

  console.log(a, b, prize);

  const smtInput = [];
  smtInput.push(`(declare-fun a () Int)`);
  smtInput.push(`(declare-fun b () Int)`);
  smtInput.push(`(assert (= (+ (* ${a[0]} a) (* ${b[0]} b)) ${prize[0]}))`);
  smtInput.push(`(assert (= (+ (* ${a[1]} a) (* ${b[1]} b)) ${prize[1]}))`);
  smtInput.push(`(assert (>= a 0.0))`);
  smtInput.push(`(assert (>= b 0.0))`);
  smtInput.push(`(check-sat)`);
  smtInput.push(`(eval (+ (* a 3) b))`);

  console.log(smtInput.join("\n"));

  try {
    const result = child_process.execSync("z3 -smt2 -in", {
      input: smtInput.join("\n"),
      stdio: ["pipe", "pipe", "inherit"],
    });

    sum += Number(result.toString("utf8").match(/\d+/));
  } catch {}

  // min where min(N) for (a[0] * N) + b[0] = prize[0];

  // let min = Infinity;
  // for (let aCount = 0; aCount <= 100; aCount++) {
  //   const leftB = (prize[0] - a[0] * aCount) / b[0];
  //   const rightB = (prize[1] - a[1] * aCount) / b[1];
  //   if (leftB !== rightB) continue;
  //   if (Math.floor(leftB) !== leftB) continue;
  //   if (leftB > 100) continue;
  //   min = Math.min(min, aCount * 3 + leftB);
  // }
  // if (min !== Infinity) sum += min;
}

output(sum).forTest(480);
