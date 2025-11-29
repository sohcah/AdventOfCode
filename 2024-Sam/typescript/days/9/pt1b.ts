import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed().chars.map(Number);

const fs = [];
let fsIndex = 0;
for (const [charIndex, char] of input.entries()) {
  if (charIndex % 2 === 0) {
    for (let i = 0; i < char; i++) fs.push(fsIndex);
    fsIndex++;
  } else {
    for (let i = 0; i < char; i++) fs.push(-1);
  }
}

let earliestBlank = 0;

for (let i = fs.length - 1; i >= 0; i--) {
  if (fs[i] === -1) continue;
  const newIndex = fs.indexOf(-1, earliestBlank);
  earliestBlank = newIndex;
  if (newIndex === -1 || newIndex > i) break;
  fs[newIndex] = fs[i];
  fs[i] = -1;
}

output(fs.map((i, n) => (i === -1 ? 0 : Number(i) * n)).sum)
  .forTest(1928)
  .forActual(6301895872542);
