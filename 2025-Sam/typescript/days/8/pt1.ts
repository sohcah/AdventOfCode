import { output, loadLines, SSet, IS_TEST, SMap } from "aocutils";

type AAAA = [number, number, number, number];

const input = loadLines().map((i, n) => [...i.split(",").map(Number), n]) as AAAA[];
// console.log(input);

const dist = (a: AAAA, b: AAAA) =>
  Math.sqrt(
    ((a[0] - b[0]) ** 2) + ((a[1] - b[1]) ** 2) + ((a[2] - b[2]) ** 2)
  )

const pairs = input.flatMap((i, n) => input.slice(n + 1).map((j) => [i, j])).sort((a, b) => dist(a[0], a[1]) - dist(b[0], b[1]));

console.info(pairs.map(i => [i, dist(i[0], i[1])]));

const connected = new Map<number, number[]>()

for (const pair of pairs.slice(0, IS_TEST ? 10 : 1000)) {
  connected.set(pair[0][3], [...connected.get(pair[0][3]) ?? [], pair[1][3]])
  connected.set(pair[1][3], [...connected.get(pair[1][3]) ?? [], pair[0][3]])
}

console.info(connected);

const withIds = input.map(i => {
  // console.info("A", i[3]);
  let min = Infinity;
  const seen = new Set<number>();
  const toCheck = [i[3]];
  while (toCheck.length) {
    const t = toCheck.shift()!;
    if (seen.has(t)) continue;
    seen.add(t);
    min = Math.min(t, min);
    for (const item of connected.get(t) ?? []) {
      toCheck.push(item);
    }
  }
  return [...i, min];
});

const grouped = [...Map.groupBy(withIds, i => i[4])].toSorted((a, b) => b[1].length - a[1].length);
console.info(grouped);
const res = grouped.slice(0, 3).map(i => i[1].length).product;

output(res).forTest(40);
