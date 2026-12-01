import { output, loadLines, loadTrimmed, load, p } from "aocutils";

const input = loadLines();
console.log(input);

let pos = 50;
let zeroCount = 0;

for (const line of input) {
  const [char, ...rest] = [...line];
  const num = Number(rest.join("")) * (char === "L" ? -1 : 1);
  pos = (pos + num + 100) % 100;
  if (pos === 0) zeroCount++;
  // console.info(line, pos);
}

output(zeroCount).forTest(3).forActual(982);
