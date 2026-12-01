import { output, loadLines } from "aocutils";

const input = loadLines();
console.log(input);

let xs = new Set([input[0].indexOf("S")]);

let splitCount = 0;

for (let y = 0; y < input.length; y++) {
  const newXs = new Set<number>();
  for (const x of xs) {
    if (input[y][x] === "^") {
      splitCount++;
      newXs.add(x - 1);
      newXs.add(x + 1);
    } else {
      newXs.add(x);
    }
  }
  xs = newXs;
}

output(splitCount).forTest(21).forActual(1615);
