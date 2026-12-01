import { output, loadTrimmed, Range } from "aocutils";

const input = loadTrimmed().split("\n\n");
const ranges = input[0].lns.map(i => i.split("-").num).map(i => new Range(i[0], i[1]));

for (let i = 0; i < 1000; i++) {
  let changed = false;

  outer: for (const range1 of ranges) {
    for (const range2 of ranges) {
      if (range1 === range2) continue;
      if (range1.overlaps(range2)) {
        // console.info(range1.start, range1.end, range2.start, range2.end, ranges.map(i => [i.start, i.end]));
        range1.start = Math.min(range1.start, range2.start);
        range1.end = Math.max(range1.end, range2.end);
        ranges.splice(ranges.indexOf(range2), 1);
        changed = true;
        continue outer;
      }
    }
  }

  if (!changed) break;
}


// console.info(ranges.map(i => [i.start, i.end]));


const sum = ranges.reduce((a, b) => a + b.length + 1, 0);

output(sum).forTest(14);
