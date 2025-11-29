import {
  output,
  loadLines,
  gridPositions,
  adjacentPositionsWithoutDiagonals,
  mKey2,
} from "aocutils";

const input = loadLines().map((i) => i.split("").map(Number));
// console.log(input);

const startPositions = [];
for (const pos of gridPositions(input)) {
  if (input[pos[0]][pos[1]] === 0) startPositions.push(pos);
}
// console.log(startPositions);

function traverse(i: number, j: number, uniques: Set<bigint>) {
  if (input[i][j] === 9) {
    uniques.add(mKey2(i, j));
    return;
  }
  for (const [i2, j2] of adjacentPositionsWithoutDiagonals(input, i, j, false)) {
    if (input[i2][j2] !== input[i][j] + 1) continue;
    traverse(i2, j2, uniques);
  }
}

let sum = 0;
for (const startPos of startPositions) {
  const uniques = new Set<bigint>();
  traverse(startPos[0], startPos[1], uniques);
  sum += uniques.size;
}

output(sum).forTest(36).forActual(674);
