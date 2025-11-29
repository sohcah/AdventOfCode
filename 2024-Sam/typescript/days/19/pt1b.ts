import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed().split("\n\n");
const towels = new Set(input[0].split(", "));
const patterns = input[1].split("\n");
const MAX_TOWEL_LENGTH = towels.array.map((i) => i.length).max();

const traverse = function (pattern: string): boolean {
  if (pattern === "") return true;
  for (let i = 1; i <= MAX_TOWEL_LENGTH && i <= pattern.length; i++) {
    if (!towels.has(pattern.slice(0, i))) continue;
    if (traverse(pattern.slice(i))) return true;
  }
  return false;
};

let count = 0;

for (const pattern of patterns) {
  if (traverse(pattern)) count++;
}

output(count).forTest(6).forActual(296);
