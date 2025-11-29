import { output, loadTrimmed } from "aocutils";
import { writeFileSync } from "fs";

const input = loadTrimmed().chars.map(Number);
console.log(input);

const fs = [];
let fsIndex = 0;
for (const [charIndex, char] of input.entries()) {
  // console.log(charIndex, char);
  if (charIndex % 2 === 0) {
    for (let i = 0; i < char; i++) fs.push(fsIndex);
    fsIndex++;
  } else {
    for (let i = 0; i < char; i++) fs.push(-1);
  }
}

// console.log(fs.map((i) => (i === -1 ? "." : i)).join(""));

let maxFsNumber = 0;
for (const f of fs) maxFsNumber = Math.max(maxFsNumber, f);

for (let fsNumber = maxFsNumber; fsNumber >= 0; fsNumber--) {
  const originalIndex = fs.indexOf(fsNumber);
  const length = fs.lastIndexOf(fsNumber) - originalIndex + 1;
  const newIndex = fs.findIndex((_, n, a) => a.slice(n, n + length).every((i) => i === -1));
  // console.log(fsNumber, originalIndex, length, newIndex);
  if (newIndex === -1 || newIndex > originalIndex) continue;
  for (let i = 0; i < length; i++) {
    [fs[newIndex + i], fs[originalIndex + i]] = [fs[originalIndex + i], fs[newIndex + i]];
  }
  // [fs[newIndex], fs[i]] = [fs[i], fs[newIndex]];

  // console.log(fs.map((i) => (i === -1 ? "." : i)).join(""));
}

// writeFileSync("pt2.txt", fs.map((i) => (i === -1 ? "." : i)).join(" "));

output(fs.map((i, n) => (i === -1 ? 0 : Number(i) * n)).sum)
  .forTest(2858)
  .forActual(6323761685944);
