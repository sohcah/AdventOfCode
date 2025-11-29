import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed().split("\n\n");

const rules = input[0].lns.map((i) => i.split("|").map(Number));
const updates = input[1].lns.map((i) => i.split(",").map(Number));

const orders = new Int8Array(128 * 100);
for (const rule of rules) {
  orders[(rule[0] << 7) + rule[1]] = -1;
  orders[(rule[1] << 7) + rule[0]] = 1;
}

let sum = 0;
for (const update of updates) {
  const sorted = update.toSorted((a, b) => orders[(a << 7) + b]);
  if (update.join(",") !== sorted.join(",")) {
    sum += sorted[Math.floor(sorted.length / 2)];
  }
}

output(sum).forTest(123).forActual(6085);
