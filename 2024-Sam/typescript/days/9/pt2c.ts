import { output, loadTrimmed, ArraySet } from "aocutils";
// import {writeFileSync} from "fs";

const input = loadTrimmed().chars.map(Number);
// console.log(input);

const fs: {
  type: number;
  length: number;
}[] = [];
let fsIndex = 0;
for (const [charIndex, char] of input.entries()) {
  if (char === 0) continue;
  if (charIndex % 2 === 0) {
    fs.push({ type: fsIndex, length: char });
    fsIndex++;
  } else {
    fs.push({ type: -1, length: char });
  }
}

const hasProcessed = new ArraySet(fsIndex);

for (let originalIndex = fs.length; originalIndex >= 0; originalIndex--) {
  if (!fs[originalIndex] || fs[originalIndex].type === -1) continue;
  const fsNumber = fs[originalIndex].type;
  if (hasProcessed.has(fsNumber)) continue;
  hasProcessed.add(fsNumber);
  const length = fs[originalIndex].length;
  const newIndex = fs.findIndex((i) => i.type === -1 && i.length >= length);
  if (newIndex === -1 || newIndex > originalIndex) continue;
  const newLength = fs[newIndex].length;

  let originalIndexShift = 0;

  let blankLength = length;
  let blankStart = originalIndex;
  let blankCount = 1;
  if (fs[originalIndex - 1]?.type === -1 && originalIndex - 1 !== newIndex) {
    blankStart--;
    blankCount++;
    blankLength += fs[originalIndex - 1].length;
    originalIndexShift--;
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
  if (!hasNextLength) originalIndexShift++;
  originalIndex += originalIndexShift;
}

let sum = 0;

let i = 0;
for (const f of fs) {
  for (let j = 0; j < f.length; j++) {
    if (f.type !== -1) sum += f.type * i;
    i++;
  }
}

output(sum).forTest(2858).forActual(6323761685944);
