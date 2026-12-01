import { output, loadLines, SSet, IS_TEST, SMap } from "aocutils";

type AAAA = [number, number, number, number];

const s = performance.now();
const input = loadLines().map((i, n) => [...i.split(",").map(Number), n]) as AAAA[];
// console.log(input);

const dist = (a: AAAA, b: AAAA) =>
  Math.sqrt(
    ((a[0] - b[0]) ** 2) + ((a[1] - b[1]) ** 2) + ((a[2] - b[2]) ** 2)
  )

const pairs = input.flatMap((i, n) => input.slice(n + 1).map((j) => [i, j])).sort((a, b) => dist(a[0], a[1]) - dist(b[0], b[1]));

console.info(performance.now() - s)

// console.info(pairs.map(i => [i, dist(i[0], i[1])]));

const connected = new Map<number, number>(input.map(i => [i[3], i[3]]));
const connectedInv = new Map<number, number[]>(input.map(i => [i[3], [i[3]]]));

let ans = 0;

for (const pair of pairs) {
  const id1 = connected.get(pair[0][3])!;
  const id2 = connected.get(pair[1][3])!;
  const max = Math.max(id1, id2);
  const min = Math.min(id2, id1)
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

// console.info(connectedInv);

// console.info(connected);

// const withIds = input.map(i => {
//   // console.info("A", i[3]);
//   let min = Infinity;
//   const seen = new Set<number>();
//   const toCheck = [i[3]];
//   while (toCheck.length) {
//     const t = toCheck.shift()!;
//     if (seen.has(t)) continue;
//     seen.add(t);
//     min = Math.min(t, min);
//     for (const item of connected.get(t) ?? []) {
//       toCheck.push(item);
//     }
//   }
//   return [...i, min];
// });

// const grouped = [...Map.groupBy(withIds, i => i[4])].toSorted((a, b) => b[1].length - a[1].length);
// console.info(grouped);
// const res = grouped.slice(0, 3).map(i => i[1].length).product;

output(ans).forTest(25272);
