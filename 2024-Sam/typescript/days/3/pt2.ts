import {p, load, output, loadLines, loadTrimmed} from "aocutils";

const input = loadTrimmed();
// const muls = [...input.matchAll(/mul\((\d+),(\d+)\)/g)];
//
// const doDonts = [...input.matchAll(/do(n't)\(\)/g)];

const d = input.split(/(?<=do(n't)?\(\))/g);
// console.log(d);

let sum = 0;
let shouldDo = true;
for (const section of d) {
  if (!section) continue;
  const muls = [...section.matchAll(/mul\((\d+),(\d+)\)/g)];
  // console.log(shouldDo, section, muls);
  if (shouldDo) sum += muls.map(i => Number(i[1]) * Number(i[2])).sum;
  if (section.endsWith("don't()")) shouldDo = false;
  if (section.endsWith("do()")) shouldDo = true;
}

// console.log(x);

output(sum).forTest(48).forActual(82045421);
