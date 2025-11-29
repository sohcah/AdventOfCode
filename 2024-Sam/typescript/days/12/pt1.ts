import {output, loadLines, gridPositions, mKey2, adjacentPositions, adjacentPositionsWithoutDiagonals} from "aocutils";

const origInput = loadLines().map((i) => i.split(""));
const input = [
  new Array(origInput[0].length + 2).fill("#"),
  ...origInput.map((i) => ["#", ...i, "#"]),
  new Array(origInput[0].length + 2).fill("#"),
];
console.log(input);

const visited = new Set<bigint>();

function traverse(i: number, j: number, target: string, area: Set<bigint>, perim: bigint[]) {
  // const key = mKey2(i, j);
  const key = `${i},${j}`;
  if (input[i][j] !== target) {
    perim.push(key);
    return;
  }
  if (visited.has(key)) return;
  visited.add(key);
  area.add(key);
  for (const adjacent of adjacentPositionsWithoutDiagonals(input, i, j)) {
    traverse(adjacent[0], adjacent[1], target, area, perim);
  }
}

let sum = 0;
for (const startPos of gridPositions(input)) {
  const key = `${startPos[0]},${startPos[1]}`;
  // const key = mKey2(startPos[0], startPos[1]);
  if (visited.has(key)) continue;
  if (input[startPos[0]][startPos[1]] === "#") continue;
  const area = new Set<bigint>();
  const perim: bigint[] = [];
  traverse(startPos[0], startPos[1], input[startPos[0]][startPos[1]], area, perim);
  console.log(input[startPos[0]][startPos[1]], area.size, perim.length);
  sum += area.size * perim.length;
}

output(sum).forTest(1930).forActual(1344578); // 140 for small example
