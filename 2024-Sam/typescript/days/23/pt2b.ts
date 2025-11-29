import { output, loadLines } from "aocutils";

const input = loadLines()
  .map((i) => i.split("-"))
  .flatMap((i) => [i, i.toReversed()]);
// console.log(input);

const pairs = new Set(input.map((i) => i.join(",")));

const map = new Map<string, string[]>();
for (const [a, b] of input) {
  if (!map.has(a)) map.set(a, []);
  map.get(a)!.push(b);
}

// console.log(map);

const visitedNodes = new Set<string>();

function* traverse(visited: string[], available: string[], start: number): Generator<string[]> {
  yield visited;
  for (let i = start; i < available.length; i++) {
    const node = available[i];
    visitedNodes.add(node);
    if (visited.every((i) => pairs.has(`${node},${i}`))) {
      yield* traverse(visited.concat(node), available, i + 1);
    }
  }
}

let best: [number, string] = [0, ""];
for (const [node, nodes] of map.entries()) {
  if (visitedNodes.has(node)) continue;

  for (const path of traverse([node], nodes, 0)) {
    if (path.length > best[0]) {
      best = [path.length, path.toSorted().join(",")];
    }
  }
}

// console.log(map.size);

output(best[1]).forTest("co,de,ka,ta").forActual("ar,ep,ih,ju,jx,le,ol,pk,pm,pp,xf,yu,zg");
