import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed().split("\n\n");
const patterns = new Set(input[0].split(", "));
const designs = input[1].split("\n");
const MAX_PATTERN_LENGTH = patterns.array.map((i) => i.length).max();

const saved = new Map<string, number>();
const traverse = function (design: string): number {
  if (saved.has(design)) return saved.get(design)!;
  if (design === "") return 1;
  let c = 0;
  for (let i = 1; i <= MAX_PATTERN_LENGTH && i <= design.length; i++) {
    if (!patterns.has(design.slice(0, i))) continue;
    c += traverse(design.slice(i));
  }
  saved.set(design, c);
  return c;
};

let count = 0;

for (const design of designs) {
  count += traverse(design);
}

output(count).forTest(16).forActual(619970556776002);
