import { output, loadLines, loadTrimmed, load, p } from "aocutils";

const input = loadLines();
console.log(input);

let pos = 50;
let zeroCount = 0;

for (const line of input) {
  const [char, ...rest] = [...line];
  const num = Number(rest.join(""));
  for (let i = 0; i < num; i++) {
    pos = (pos + ((char === "L" ? -1 : 1)) + 100) % 100;
    if (pos === 0) zeroCount++;
  }
}

output(zeroCount).forTest(6).forActual(6106);
