import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed().split("\n\n");

const rules = input[0].lns.map((i) => i.split("|").map(Number));
const updates = input[1].lns.map((i) => i.split(",").map(Number));

const orders = new Map<number, number>();
for (const rule of rules) {
  orders.set(rule[0] * 1000 + rule[1], -1);
  orders.set(rule[1] * 1000 + rule[0], 1);
}

let sum = 0;
for (const update of updates) {
  const sorted = update.toSorted((a, b) => orders.get(a * 1000 + b) ?? 0);
  if (update.join(",") !== sorted.join(",")) {
    sum += sorted[Math.floor(sorted.length / 2)];
  }
}

output(sum).forTest(123).forActual(6085);
