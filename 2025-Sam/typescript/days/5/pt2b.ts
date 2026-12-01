import { output, loadTrimmed, Range } from "aocutils";

const input = loadTrimmed().split("\n\n");
const ranges = input[0].lns
  .map((i) => i.split("-").num)
  .map((i) => new Range(i[0], i[1]))
  .sortByAsc((i) => i.start);

const mergedRanges = [ranges[0]];
for (const range of ranges.slice(1)) {
  const lastRange = mergedRanges.at(-1)!;
  if (lastRange.end + 1 >= range.start) {
    lastRange.end = Math.max(lastRange.end, range.end);
  } else {
    mergedRanges.push(range);
  }
}

const sum = mergedRanges.reduce((a, b) => a + b.length + 1, 0);

output(sum).forTest(14).forActual(348548952146313);
