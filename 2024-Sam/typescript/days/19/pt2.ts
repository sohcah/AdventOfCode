import { output, loadLines, loadTrimmed, cached } from "aocutils";

const input = loadTrimmed().split("\n\n");
const towels = input[0].split(", ");
const patterns = input[1].split("\n");

const traverse = cached(function (pattern: string): number {
  if (pattern === "") {
    return 1;
  }
  let c = 0;
  for (const towel of towels) {
    if (!pattern.startsWith(towel)) continue;
    c += traverse(pattern.slice(towel.length));
  }
  return c;
});

let count = 0;

for (const pattern of patterns) {
  console.log(pattern);
  count += traverse(pattern);
  // count++;
}

output(count).forTest(16);
