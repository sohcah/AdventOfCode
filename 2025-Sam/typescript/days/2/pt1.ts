import { output, loadTrimmed } from "aocutils";

// My brain completely skipped the word "range" for a good few minutes and was very confused.

const input = loadTrimmed().split(",").map(i => i.split("-"));

let sum = 0;

for (const line of input) {
  const [min, max] = line.map(Number);
  console.info(Number(max) - Number(min));
  for (let id = min; id <= max; id++) {
    const idStr = id.toString();
    if (idStr.slice(0, idStr.length / 2) === idStr.slice(idStr.length / 2)) sum += id;
  }
}

output(sum).forTest(1227775554).forActual(26255179562);
