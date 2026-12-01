import { output, loadLines, SSet, IS_TEST, SMap } from "aocutils";

type AAAA = [number, number, number, number];

const input = loadLines().map((i, n) => [...i.split(",").map(Number), n]) as AAAA[];

const dist = (a: AAAA, b: AAAA) =>
  Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2);

function bucketSort(items: [AAAA, AAAA, number][]) {
  let min = Infinity;
  let max = -Infinity;
  for (const item of items) {
    min = Math.min(min, item[2]);
    max = Math.max(max, item[2]);
  }
  const BUCKETS = items.length;
  const bucketCount = (max - min + 1) / BUCKETS;
  const buckets: ([AAAA, AAAA, number][] | 0)[] = new Array(BUCKETS).fill(0);
  for (const item of items) {
    const bucketN = Math.floor((item[2] - min) / bucketCount);
    if (buckets[bucketN] === 0) buckets[bucketN] = [];
    buckets[bucketN].push(item);
  }
  return Iterator.from(buckets)
    .filter((i) => i !== 0)
    .flatMap((i) => i.sort((a, b) => a[2] - b[2]));
}

const rawPairs = input.flatMap((i, n) =>
  input.slice(n + 1).map((j): [AAAA, AAAA, number] => [i, j, dist(i, j)])
);
const pairs = bucketSort(rawPairs);

const connected = new Map<number, number[]>();

for (const pair of pairs.take(IS_TEST ? 10 : 1000)) {
  connected.set(pair[0][3], [...(connected.get(pair[0][3]) ?? []), pair[1][3]]);
  connected.set(pair[1][3], [...(connected.get(pair[1][3]) ?? []), pair[0][3]]);
}

const withIds = input.map((i) => {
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

const grouped = [...Map.groupBy(withIds, (i) => i[4])].toSorted(
  (a, b) => b[1].length - a[1].length
);
const res = grouped.slice(0, 3).map((i) => i[1].length).product;

output(res).forTest(40).forActual(103488);
