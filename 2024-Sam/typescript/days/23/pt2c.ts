import { output, loadLines } from "aocutils";

const input = loadLines()
  .map((i) => i.split("-"))
  .flatMap((i) => [i, [i[1], i[0]]]);

const map = new Map<string, Set<string>>();
for (const [a, b] of input) {
  if (!map.has(a)) map.set(a, new Set());
  map.get(a)!.add(b);
}

const visitedNodes = new Set<string>();

function* traverse(visited: string[], available: string[], start: number): Generator<string[]> {
  yield visited;
  for (let i = start; i < available.length; i++) {
    const node = available[i];
    visitedNodes.add(node);
    if (visited.every((i) => map.get(node)!.has(i))) {
      visited.push(node);
      yield* traverse(visited, available, i + 1);
      visited.pop();
    }
  }
}

let best: string[] = [];
for (const [node, nodes] of map.entries()) {
  if (visitedNodes.has(node)) continue;

  for (const path of traverse([node], [...nodes], 0)) {
    if (path.length > best.length) {
      best = [...path];
    }
  }
}

output(best.toSorted().join(","))
  .forTest("co,de,ka,ta")
  .forActual("ar,ep,ih,ju,jx,le,ol,pk,pm,pp,xf,yu,zg");
