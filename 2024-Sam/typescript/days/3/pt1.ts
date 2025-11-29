import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed();
const x = [...input.matchAll(/mul\((\d+),(\d+)\)/g)];

// console.log(x);

output(x.map((i) => Number(i[1]) * Number(i[2])).sum)
  .forTest(161085926)
  .forActual(161085926);
