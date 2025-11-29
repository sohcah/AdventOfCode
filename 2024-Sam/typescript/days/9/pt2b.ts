import { output, loadTrimmed } from "aocutils";
// import {writeFileSync} from "fs";

const input = loadTrimmed().chars.map(Number);
// console.log(input);

const fs: {
  type: number;
  length: number;
}[] = [];
let fsIndex = 0;
for (const [charIndex, char] of input.entries()) {
  // console.log(charIndex, char);
  if (char === 0) continue;
  if (charIndex % 2 === 0) {
    fs.push({ type: fsIndex, length: char });
    fsIndex++;
  } else {
    fs.push({ type: -1, length: char });
  }
}

// 0(5) -1(5) 1(3) -1(5) 2(4) -1(6)
// 0(5) 2(4) -1(1) 1(3) -1(5) -1(4) -1(6)

for (let fsNumber = fsIndex; fsNumber >= 0; fsNumber--) {
  const originalIndex = fs.findIndex((i) => i.type === fsNumber);
  if (originalIndex === -1) continue;
  const length = fs[originalIndex].length;
  const newIndex = fs.findIndex((i) => i.type === -1 && i.length >= length);
  if (newIndex === -1 || newIndex > originalIndex) continue;
  const newLength = fs[newIndex].length;

  let blankLength = length;
  let blankStart = originalIndex;
  let blankCount = 1;
  if (fs[originalIndex - 1]?.type === -1 && originalIndex - 1 !== newIndex) {
    blankStart--;
    blankCount++;
    blankLength += fs[originalIndex - 1].length;
  }
  if (fs[originalIndex + 1]?.type === -1) {
    blankCount++;
    blankLength += fs[originalIndex + 1].length;
  }
  fs.splice(blankStart, blankCount, { type: -1, length: blankLength });
  const hasNextLength = fs[newIndex + 1]?.type === -1;
  const nextLength = hasNextLength ? fs[newIndex + 1].length : 0;
  fs.splice(
    newIndex,
    hasNextLength ? 2 : 1,
    {
      type: fsNumber,
      length,
    },
    ...(newLength - length + nextLength
      ? [
          {
            type: -1,
            length: newLength - length + nextLength,
          },
        ]
      : [])
  );
}

let sum = 0;

// let fsString = "";

let i = 0;
for (const f of fs) {
  for (let j = 0; j < f.length; j++) {
    if (f.type !== -1) sum += f.type * i;
    // fsString += String(f.type === -1 ? "." : f.type) + " ";
    i++;
  }
}

// writeFileSync("pt2b.txt", fsString);

// console.log(fsString);

output(sum).forTest(2858).forActual(6323761685944);
