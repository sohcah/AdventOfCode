import { output, loadLines, gridPositions, adjacentPositionsWithoutDiagonals } from "aocutils";

const input = loadLines().map((i) => i.split("").map(Number));
// console.log(input);

const startPositions = [];
for (const pos of gridPositions(input)) {
  if (input[pos[0]][pos[1]] === 0) startPositions.push(pos);
}
// console.log(startPositions);

function traverse(i: number, j: number) {
  if (input[i][j] === 9) return 1;
  let count = 0;
  for (const [i2, j2] of adjacentPositionsWithoutDiagonals(input, i, j, false)) {
    if (input[i2][j2] !== input[i][j] + 1) continue;
    count += traverse(i2, j2);
  }
  return count;
}

let sum = 0;
for (const startPos of startPositions) {
  sum += traverse(startPos[0], startPos[1]);
}

output(sum).forTest(81).forActual(1372);
