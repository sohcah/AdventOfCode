import { output, loadTrimmed } from "aocutils";

// Regex approach (credit to __monitor__ for suggestion)

const input = loadTrimmed()
  .split(",")
  .map((i) => i.split("-").map(Number));

let sum = 0;

for (const [min, max] of input) {
  for (let id = min; id <= max; id++) {
    const idStr = id.toString();
    if (idStr.match(/^(\d+)\1+$/)) {
      sum += id;
    }
  }
}

output(sum).forTest(4174379265).forActual(31680313976);
