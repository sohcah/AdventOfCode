import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(""));
// console.log(input);

const ROWS = input.length;
const COLS = input[0].length;

const nodes = new Map<string, [number, number][]>();

for (let row = 0; row < ROWS; row++) {
  for (let col = 0; col < COLS; col++) {
    const node = input[row][col];
    if (node !== ".") {
      if (!nodes.has(node)) nodes.set(node, []);
      nodes.get(node)!.push([col, row]);
    }
  }
}

const set = new Set();

for (const [nodeType, nodeList] of nodes.entries()) {
  // console.log(nodeType, nodeList);
  for (const nodeA of nodeList) {
    for (const nodeB of nodeList) {
      if (nodeA === nodeB) continue;
      // console.log(nodeType, nodeA, nodeB);
      for (let i = 0; i < 100; i++) {
        const antiNodePos = [
          nodeA[0] + i * (nodeA[0] - nodeB[0]),
          nodeA[1] + i * (nodeA[1] - nodeB[1]),
        ];
        if (antiNodePos[0] < 0) break;
        if (antiNodePos[0] >= ROWS) break;
        if (antiNodePos[1] < 0) break;
        if (antiNodePos[1] >= COLS) break;
        set.add(antiNodePos.join(","));
      }
    }
  }
}

output(set.size).forTest(34).forActual(955);
