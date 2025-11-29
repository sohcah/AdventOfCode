import { p, load, output, loadLines, Region2D } from "aocutils";

const input = loadLines().map((i) => i.split(""));

const MAS = ["M", "A", "S"];

function mas(y: number, x: number, mY: number, mX: number) {
  const pairs = [];
  for (let d = -1; d <= 1; d++) {
    if (input[y + d * mY]?.[x + d * mX] !== MAS[d + 1]) return [];
    pairs.push(`${y + d * mY},${x + d * mX}`);
  }
  return pairs;
}

const XMAS = ["X", "M", "A", "S"];

function xmas(y: number, x: number, mY: number, mX: number) {
  const pairs = [];
  for (let d = 0; d < 4; d++) {
    if (input[y + d * mY]?.[x + d * mX] !== XMAS[d]) return [];
    pairs.push(`${y + d * mY},${x + d * mX}`);
  }
  return pairs;
}

const xmasCells = new Set<string>();
const masCells = new Set<string>();

for (let y = 0; y < input.length; y++) {
  for (let x = 0; x < input[y].length; x++) {
    const xmasPairs = [];
    xmasPairs.push(...xmas(y, x, 1, 0));
    xmasPairs.push(...xmas(y, x, -1, 0));
    xmasPairs.push(...xmas(y, x, 0, 1));
    xmasPairs.push(...xmas(y, x, 0, -1));
    xmasPairs.push(...xmas(y, x, 1, 1));
    xmasPairs.push(...xmas(y, x, 1, -1));
    xmasPairs.push(...xmas(y, x, -1, 1));
    xmasPairs.push(...xmas(y, x, -1, -1));
    for (const xPair of xmasPairs) xmasCells.add(xPair);

    const masPairs = [];
    masPairs.push(...mas(y, x, 1, 1));
    masPairs.push(...mas(y, x, 1, -1));
    masPairs.push(...mas(y, x, -1, 1));
    masPairs.push(...mas(y, x, -1, -1));
    // console.log(y, x, pairs);
    if (masPairs.length === 6) for (const xPair of masPairs) masCells.add(xPair);
  }
}

for (let y = 0; y < input.length; y++) {
  let line = "";
  for (let x = 0; x < input[y].length; x++) {
    line += masCells.has(`${y},${x}`) ? input[y][x] : ".";
  }
  console.log(line);
}

// console.log(coordPairs);

output(0).forTest(0);
