import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed().split("\n\n");
const patterns = new Set(input[0].split(", "));
const designs = input[1].split("\n");
const MAX_PATTERN_LENGTH = patterns.array.map((i) => i.length).max();

const saved = new Map<string, boolean>();
const traverse = function (design: string): boolean {
  if (design === "") return true;
  if (saved.has(design)) return saved.get(design)!;
  for (let i = 1; i <= MAX_PATTERN_LENGTH && i <= design.length; i++) {
    if (!patterns.has(design.slice(0, i))) continue;
    if (traverse(design.slice(i))) {
      saved.set(design, true);
      return true;
    }
  }
  saved.set(design, false);
  return false;
};

let count = 0;

for (const design of designs) {
  if (traverse(design)) count++;
}

output(count).forTest(6).forActual(296);
