import {
  output,
  loadLines,
  gridPositions,
  createIKey2,
  adjacentPositionsWithoutDiagonals,
} from "aocutils";

const getKey = createIKey2(1000);

const origInput = loadLines().map((i) => i.split("").map((i) => i.charCodeAt(0)));
const input: number[][] = [
  new Array(origInput[0].length + 2).fill(-1),
  ...origInput.map((i) => [-1, ...i, -1]),
  new Array(origInput[0].length + 2).fill(-1),
];

const visited = new Set<number>();

function traverse(
  i: number,
  j: number,
  dir: number,
  target: number,
  area: Set<number>,
  perim: [number, number, number][]
) {
  const key = getKey(i, j);
  if (input[i][j] !== target) {
    perim.push([i, j, dir]);
    return;
  }
  if (visited.has(key)) return;
  visited.add(key);
  area.add(key);
  let nDir = 0;
  for (const adjacent of adjacentPositionsWithoutDiagonals(input, i, j)) {
    nDir++;
    traverse(adjacent[0], adjacent[1], nDir, target, area, perim);
  }
}

function traverse2(i: number, j: number, dir: number, perim: [number, number, number][]) {
  const index = perim.findIndex((a) => a[0] === i && a[1] === j && a[2] === dir);
  if (index === -1) return;
  perim.splice(index, 1);
  traverse2(i, j + 1, dir, perim);
  traverse2(i, j - 1, dir, perim);
  traverse2(i + 1, j, dir, perim);
  traverse2(i - 1, j, dir, perim);
}

let sum = 0;
for (const startPos of gridPositions(input)) {
  const key = getKey(startPos[0], startPos[1]);
  if (visited.has(key)) continue;
  if (input[startPos[0]][startPos[1]] === -1) continue;
  const area = new Set<number>();
  const perim: [number, number, number][] = [];
  traverse(startPos[0], startPos[1], 0, input[startPos[0]][startPos[1]], area, perim);

  let sides = 0;
  while (perim.length) {
    traverse2(perim[0][0], perim[0][1], perim[0][2], perim);
    sides++;
  }

  sum += area.size * sides;
}

output(sum).forTest(1206).forActual(814302);
