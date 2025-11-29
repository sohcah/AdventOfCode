import {
  output,
  loadLines,
  gridPositions,
  createIKey2,
  adjacentPositionsWithoutDiagonals,
} from "aocutils";

const getKey = createIKey2(1000);

const origInput = loadLines().map((i) => i.split("").map((i) => i.charCodeAt(0)));
const input = [
  new Array(origInput[0].length + 2).fill(-1),
  ...origInput.map((i) => [-1, ...i, -1]),
  new Array(origInput[0].length + 2).fill(-1),
];

const visited = new Set<number>();

function traverse(
  i: number,
  j: number,
  target: number,
  area: {
    count: number;
  },
  perim: {
    count: number;
  }
) {
  const key = getKey(i, j);
  if (input[i][j] !== target) {
    perim.count++;
    return;
  }
  if (visited.has(key)) return;
  visited.add(key);
  area.count++;
  for (const adjacent of adjacentPositionsWithoutDiagonals(input, i, j)) {
    traverse(adjacent[0], adjacent[1], target, area, perim);
  }
}

let sum = 0;
for (const [i, j] of gridPositions(input)) {
  const key = getKey(i, j);
  if (visited.has(key)) continue;
  if (input[i][j] === -1) continue;
  const area = { count: 0 };
  const perim = { count: 0 };
  traverse(i, j, input[i][j], area, perim);
  sum += area.count * perim.count;
}

output(sum).forTest(1930).forActual(1344578); // 140 for small example
