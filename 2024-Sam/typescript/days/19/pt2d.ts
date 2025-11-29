import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed().split("\n\n");
const towels = new Set(input[0].split(", "));
const patterns = input[1].split("\n");
const MAX_TOWEL_LENGTH = towels.array.map((i) => i.length).max();

const saved = new Map<string, number>();
const traverse = function (pattern: string): number {
  if (saved.has(pattern)) return saved.get(pattern)!;
  if (pattern === "") return 1;
  let c = 0;
  for (let i = 1; i <= MAX_TOWEL_LENGTH && i <= pattern.length; i++) {
    if (!towels.has(pattern.slice(0, i))) continue;
    c += traverse(pattern.slice(i));
  }
  saved.set(pattern, c);
  return c;
};

let count = 0;

for (const pattern of patterns) {
  count += traverse(pattern);
}

output(count).forTest(16).forActual(619970556776002);
