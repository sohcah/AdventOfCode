import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed().split("\n\n");

const rules = input[0].lns.map((i) => i.split("|").map(Number));
const updates = input[1].lns.map((i) => i.split(",").map(Number));

// console.log(rules);
// console.log(updates);

const orders = new Map<number, number>();
for (const rule of rules) {
  if (rule[0] < rule[1]) {
    orders.set(rule[0] * 1000 + rule[1], 1);
  } else {
    orders.set(rule[1] * 1000 + rule[0], -1);
  }
}

let sum = 0;
for (const update of updates) {
  const sorted = update.toSorted((a, b) => {
    const min = Math.min(a, b);
    const max = Math.max(a, b);
    return (orders.get(min * 1000 + max) ?? 0) * (min === a ? -1 : 1);
  });
  // console.log(update, sorted);
  if (update.join(",") === sorted.join(",")) {
    sum += update[Math.floor(update.length / 2)];
  }
}

output(sum).forTest(143).forActual(4924);
