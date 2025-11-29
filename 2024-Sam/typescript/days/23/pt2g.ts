import { output, loadLines } from "aocutils";

const input = loadLines()
  .map((i) => i.split("-"))
  .flatMap((i) => [i, [i[1], i[0]]]);

const origMap = new Map<string, Set<string>>();
for (const [a, b] of input) {
  if (!origMap.has(a)) origMap.set(a, new Set());
  origMap.get(a)!.add(b);
}

const keysArray = origMap.keys().toArray().sort();
const keyIndexes = new Map(keysArray.map((k, i) => [k, i]));

const map = new Map<number, Set<number>>();
for (const [index, key] of keysArray.entries()) {
  map.set(
    index,
    new Set([...origMap.get(key)!].map((i) => keyIndexes.get(i)!).sort((a, b) => a - b))
  );
}

let best: number[] = [];
function traverse(visited: number[], available: number[], start: number) {
  if (visited.length + available.length - start <= best.length) return;
  if (visited.length > best.length) best = [...visited];
  for (let i = start; i < available.length; i++) {
    const node = available[i];
    if (visited.every((i) => map.get(node)!.has(i))) {
      visited.push(node);
      traverse(visited, available, i + 1);
      visited.pop();
    }
  }
}

const visitedNodes = new Set<number>();
for (const [node, nodes] of map.entries()) {
  const available = [...nodes];
  traverse(
    [node],
    available,
    Math.max(
      0,
      available.findIndex((i) => !visitedNodes.has(i))
    )
  );
  visitedNodes.add(node);
}

output(best.map((i) => keysArray[i]).join(","))
  .forTest("co,de,ka,ta")
  .forActual("ar,ep,ih,ju,jx,le,ol,pk,pm,pp,xf,yu,zg");
