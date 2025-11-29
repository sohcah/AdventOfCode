import { output, loadLines, ArraySet } from "aocutils";

const input = loadLines().map(BigInt);
// console.log(input);

let sum = 0n;
const allDiffs: [Int8Array, Int8Array][] = [];
for (const line of input) {
  let score = line;
  const diffs = new Int8Array(2000);
  const scores = new Int8Array(2000);
  for (let i = 0; i < 2000; i++) {
    const lastScore = Number(score) % 10;
    score = (score ^ (score * 64n)) % 16777216n;
    score = (score ^ (score / 32n)) % 16777216n;
    score = (score ^ (score * 2048n)) % 16777216n;
    const newScore = Number(score) % 10;
    diffs[i] = newScore - lastScore;
    scores[i] = newScore;
  }
  allDiffs.push([diffs, scores]);
  // console.log(diffs);
  // console.log(line, score);
  sum += score;
}

function count(a: number, b: number, c: number, d: number) {
  let sum = 0;
  let index = -1;
  for (const [diffs, scores] of allDiffs) {
    index++;
    if (abSkip.has(index)) continue;
    if (abcSkip.has(index)) continue;
    let foundAb = false;
    let foundAbc = false;
    for (let i = 0; i < diffs.length - 3; i++) {
      if (diffs[i] === a && diffs[i + 1] === b) {
        foundAb = true;
        if (diffs[i + 2] === c) {
          foundAbc = true;
          if (diffs[i + 3] === d) {
            sum += scores[i + 3];
            break;
          }
        }
      }
    }
    if (!foundAb) abSkip.add(index);
    if (!foundAbc) abcSkip.add(index);
  }
  return sum;
}

// console.log(allDiffs[0][0].slice(0, 10))

let best: [number, number[]] = [0, [-10, -10, -10, -10]];
const abSkip = new ArraySet(input.length);
const abcSkip = new ArraySet(input.length);
for (let a = -9; a < 9; a++) {
  for (let b = -9; b < 9; b++) {
    console.log(a, b);
    abSkip.clear();
    for (let c = -9; c < 9; c++) {
      abcSkip.clear();
      // console.log(abSkip.size);
      for (let d = -9; d < 9; d++) {
        const score = count(a, b, c, d);
        if (score > best[0]) {
          best = [score, [a, b, c, d]];
          console.log(score);
        }
      }
    }
  }
}

console.log(best);

output(best[0]).forTest(23);
