import { output, loadLines, adjacentPositions } from "aocutils";

const input = loadLines().map(i => i.chars);

let sum = 0;
let out = "";
for (let i = 0; i < input.length; i++) {
  for (let j = 0; j < input[i].length; j++) {
    if (input[i][j] === ".") continue;
    let adjSum = 0;
    for (const adj of adjacentPositions(input, i, j, false)) {
      if (input[adj[0]][adj[1]] === "@") adjSum++;
    }
    if (adjSum < 4) sum++;
  }
  out += "\n";
}

output(sum).forTest(13).forActual(1553);
