import { output, loadLines } from "aocutils";

const input = loadLines()
  .map((i) => i.split("-"))
  .flatMap((i) => [i, [i[1], i[0]]]);

const origMap = new Map<string, Set<string>>();
for (const [a, b] of input) {
  if (!origMap.has(a)) origMap.set(a, new Set());
  origMap.get(a)!.add(b);
}

const map = new Map<string, Set<string>>();
for (const key of origMap.keys().toArray().sort()) {
  map.set(key, new Set([...origMap.get(key)!].sort()));
}

let best: string[] = [];
function traverse(visited: string[], available: string[], start: number) {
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

let lastNode = "";
for (const [node, nodes] of map.entries()) {
  const available = [...nodes];
  traverse([node], available, available.indexOf(lastNode) + 1);
  lastNode = node;
}

output(best.join(",")).forTest("co,de,ka,ta").forActual("ar,ep,ih,ju,jx,le,ol,pk,pm,pp,xf,yu,zg");
