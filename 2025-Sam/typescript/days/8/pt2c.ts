import { output, loadLines, SSet, IS_TEST, SMap, LinkedList } from "aocutils";

type AAAA = [number, number, number, number];

const input = loadLines().map((i, n) => [...i.split(",").map(Number), n]) as AAAA[];

const dist = (a: AAAA, b: AAAA) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;

function bucketSort(items: [AAAA, AAAA, number][]) {
  const start = performance.now();
  let min = Infinity;
  let max = -Infinity;
  for (const item of items) {
    if (item[2] < min) min = item[2];
    if (item[2] > max) max = item[2];
  }
  console.info("minmax", performance.now() - start);
  const BUCKETS = items.length;
  const bucketCount = (max - min + 1) / BUCKETS;
  const buckets: ([AAAA, AAAA, number][] | 0)[] = new Array(BUCKETS).fill(0);
  console.info("buckets_create", performance.now() - start);
  for (const item of items) {
    const bucketN = Math.floor((item[2] - min) / bucketCount);
    if (buckets[bucketN] === 0) buckets[bucketN] = [];
    buckets[bucketN].push(item);
  }
  console.info("buckets", performance.now() - start);
  return Iterator.from(buckets).filter(i => i !== 0).flatMap(i => i.sort((a, b) => a[2] - b[2]));
}

const rawPairs = input.flatMap((i, n) =>
  input.slice(n + 1).map((j): [AAAA, AAAA, number] => [i, j, dist(i, j)])
);
const pairs = bucketSort(rawPairs);

const connected = new Map<number, number>(input.map((i) => [i[3], i[3]]));
const connectedInv = new Map<number, number[]>(input.map((i) => [i[3], [i[3]]]));

let ans = 0;

for (const pair of pairs) {
  const id1 = connected.get(pair[0][3])!;
  const id2 = connected.get(pair[1][3])!;
  const max = Math.max(id1, id2);
  const min = Math.min(id2, id1);
  if (id1 === id2) continue;
  const old = connectedInv.get(max)!;
  connectedInv.set(min, [...connectedInv.get(min)!, ...old]);
  connectedInv.set(max, []);
  for (const item of old) {
    connected.set(item, min);
  }
  if (connectedInv.get(min)!.length === input.length) {
    ans = pair[0][0] * pair[1][0];
    break;
  }
}

output(ans).forTest(25272).forActual(8759985540);
