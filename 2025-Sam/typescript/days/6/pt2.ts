import { output, loadInput } from "aocutils";

const input = loadInput().split("\n");
// console.log(input);

const spaceIndexes = [
  -1,
  ...input
    .map((i) => new Set([...i.matchAll(/\s/g).map((i) => i.index)]))
    .reduce((a, b) => a.intersection(b)),
];

// console.info(spaceIndexes);

let sum = 0;

for (let i = 0; i < spaceIndexes.length; i++) {
  const sections = input.map((l) => l.slice(spaceIndexes[i] + 1, spaceIndexes[i + 1]));
  // console.log(sections);

  let numbers = [];
  for (let j = 0; j < sections[0].length; j++) {
    const num = sections.slice(0, -1).reduce((a, b) => a + b[j], "");
    numbers.push(Number(num.trim()));
  }

  const op = sections.at(-1)!.trim();

  if (op === "*") {
    sum += numbers.reduce((a, b) => a * b);
  } else {
    sum += numbers.reduce((a, b) => a + b);
  }
}

output(sum).forTest(3263827).forActual(9608327000261);
