import { output, loadLines, adjacentPositions } from "aocutils";

let input = loadLines().map((i) => i.chars);

let sum = 0;

for (let i = 0; i < 1000; i++) {
  let changed = false;
  for (let i = 0; i < input.length; i++) {
    for (let j = 0; j < input[i].length; j++) {
      if (input[i][j] === ".") continue;
      let adjSum = 0;
      for (const adj of adjacentPositions(input, i, j, false)) {
        if (input[adj[0]][adj[1]] === "@") adjSum++;
      }
      if (adjSum < 4) {
        sum++;
        changed = true;
        input[i][j] = ".";
      }
    }
  }
  if (!changed) break;
}

output(sum).forTest(43).forActual(8442);
