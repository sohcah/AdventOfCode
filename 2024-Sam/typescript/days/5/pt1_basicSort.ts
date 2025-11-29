import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed().split("\n\n");

const rules = input[0].lns.map((i) => i.split("|").map(Number));
const updates = input[1].lns.map((i) => i.split(",").map(Number));

let sum = 0;
for (const update of updates) {
  const sorted = update.toSorted((a, b) => {
    if (rules.find((i) => i[0] === a && i[1] === b)) return -1;
    if (rules.find((i) => i[0] === b && i[1] === a)) return 1;
    return 0;
  });
  if (update.join(",") === sorted.join(",")) {
    sum += update[Math.floor(update.length / 2)];
  }
}

output(sum).forTest(123).forActual(4924);
