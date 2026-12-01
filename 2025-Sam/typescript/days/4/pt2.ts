import { output, loadLines, adjacentPositions } from "aocutils";

let input = loadLines().map((i) => i.chars);

let sum = 0;

for (let i = 0; i < 1000; i++) {
  let changed = false;
  const newGrid = [];
  for (let i = 0; i < input.length; i++) {
    const newGridRow = [];
    for (let j = 0; j < input[i].length; j++) {
      if (input[i][j] === ".") {
        newGridRow.push(".");
        continue;
      }
      let adjSum = 0;
      for (const adj of adjacentPositions(input, i, j, false)) {
        if (input[adj[0]][adj[1]] === "@") adjSum++;
      }
      if (adjSum < 4) {
        sum++;
        changed = true;
        newGridRow.push(".");
      } else {
        newGridRow.push("@");
      }
    }
    newGrid.push(newGridRow);
  }
  if (!changed) break;
  input = newGrid;
}

output(sum).forTest(43);
