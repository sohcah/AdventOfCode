import { output, loadLines, loadTrimmed } from "aocutils";

const input = loadTrimmed().split("\n\n");
const towels = input[0].split(", ");
const patterns = input[1].split("\n");

function traverse(pattern: string) {
  if (pattern === "") return true;
  for (const towel of towels) {
    if (!pattern.startsWith(towel)) continue;
    if (traverse(pattern.slice(towel.length))) return true;
  }
  return false;
}

let count = 0;

for (const pattern of patterns) {
  if (traverse(pattern)) count++;
  // console.log(pattern);
}

output(count).forTest(6).forActual(296);
