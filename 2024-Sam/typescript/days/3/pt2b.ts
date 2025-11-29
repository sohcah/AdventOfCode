import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed();
const muls = [...input.matchAll(/mul\((\d+),(\d+)\)/g)];

const doDonts = [...input.matchAll(/do(n't)?\(\)/g)];

const sum = muls.map((i) => {
  if (doDonts.findLast((d) => d.index < i.index)?.[0] === "don't()") return 0;
  return Number(i[1]) * Number(i[2]);
}).sum;

output(sum).forTest(48).forActual(82045421);
