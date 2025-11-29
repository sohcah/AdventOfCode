import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed().split(" ").map(Number);

const digits = (n: number) => Math.floor(Math.log10(n) + 1);

function inc(map: Map<number, number>, key: number, by: number) {
  map.set(key, (map.get(key) ?? 0) + by);
}

let counts = new Map<number, number>();
for (const i of input) inc(counts, i, 1);

for (let i = 0; i < 25; i++) {
  const newCounts = new Map<number, number>();

  for (const [number, count] of counts) {
    if (number === 0) {
      inc(newCounts, 1, count);
      continue;
    }
    const d = digits(number);
    if (d % 2 === 0) {
      inc(newCounts, number % 10 ** (d / 2), count);
      inc(newCounts, Math.floor(number / 10 ** (d / 2)), count);
      continue;
    }
    inc(newCounts, number * 2024, count);
  }
  counts = newCounts;
}
output(counts.valuesArray().sum).forTest(55312).forActual(198089);
