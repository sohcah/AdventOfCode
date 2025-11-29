import { output, loadLines, loadTrimmed, cached } from "aocutils";

const input = loadTrimmed().split("\n\n");
const towels = input[0].split(", ");
const patterns = input[1].split("\n");

const saved = new Map<string, number>();
const traverse = function (pattern: string): number {
  if (saved.has(pattern)) return saved.get(pattern)!;
  if (pattern === "") return 1;
  let c = 0;
  for (const towel of towels) {
    if (!pattern.startsWith(towel)) continue;
    c += traverse(pattern.slice(towel.length));
  }
  saved.set(pattern, c);
  return c;
};

let count = 0;

for (const pattern of patterns) {
  count += traverse(pattern);
}

output(count).forTest(16).forActual(619970556776002);
