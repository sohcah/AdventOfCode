import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed().chars.map(Number);
console.log(input);

let fs = [];
let fsIndex = 0;
for (const [charIndex, char] of input.entries()) {
  // console.log(charIndex, char);
  if (charIndex % 2 === 0) {
    for (let i = 0; i < char; i++) fs.push(String(fsIndex));
    fsIndex++;
  } else {
    for (let i = 0; i < char; i++) fs.push(".");
  }
}

// console.log(fs.join(""));

for (let i = fs.length - 1; i >= 0; i--) {
  if (fs[i] === ".") continue;
  const newIndex = fs.indexOf(".");
  if (newIndex === -1 || newIndex > i) break;
  [fs[newIndex], fs[i]] = [fs[i], fs[newIndex]];

  // console.log(fs.join(""));
}

output(fs.map((i, n) => i === "." ? 0 : Number(i) * n).sum).forTest(1928);
