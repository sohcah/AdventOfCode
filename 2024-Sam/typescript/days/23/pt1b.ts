import { output, loadLines } from "aocutils";

const input = loadLines()
  .map((i) => i.split("-"))
  .flatMap((i) => [i, i.toReversed()]);
// console.log(input);

const map = new Map<string, string[]>();
for (const [a, b] of input) {
  if (!map.has(a)) map.set(a, []);
  map.get(a)!.push(b);
}

const uniq = new Set<string>();

for (const [a, bs] of map.entries()) {
  if (!a.startsWith("t")) continue;
  let i = 0;
  for (const b of bs) {
    i++;
    for (const c of bs.slice(i)) {
      if (!map.get(b)!.includes(c)) continue;
      uniq.add([a, b, c].sort().join(""));
    }
  }
}

output(uniq.size).forTest(7).forActual(1098);
