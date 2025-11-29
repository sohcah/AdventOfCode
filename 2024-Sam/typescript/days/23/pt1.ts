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

// console.log(map);

const uniq = new Set<string>();

for (const [a, bs] of map.entries()) {
  for (const b of bs) {
    for (const c of bs) {
      if (!map.get(b)!.includes(c)) continue;
      uniq.add("-" + [a, b, c].sort().join("-"));
    }
  }
}

// console.log([...uniq].sort());

const ts = [...uniq].filter(i => i.includes("-t"));

// console.log(ts);

output(ts.length).forTest(1);
