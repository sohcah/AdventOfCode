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

let sum = 0;
for (const startPos of gridPositions(input)) {
  const key = getKey(startPos[0], startPos[1]);
  if (visited.has(key)) continue;
  if (input[startPos[0]][startPos[1]] === -1) continue;
  const area = new Set<number>();
  const perim: [number, number, number][] = [];
  traverse(startPos[0], startPos[1], 0, input[startPos[0]][startPos[1]], area, perim);

  const sides: [number, number, number][][] = [[perim[0]]];

  let workingPerim = perim.slice(1);

  while (true) {
    const newPerim: [number, number, number][] = [];
    let changed = false;
    const side = sides.at(-1)!;
    outer: for (const p of workingPerim) {
      for (const adj of adjacentPositionsWithoutDiagonals(input, p[0], p[1])) {
        if (
          side.some((j) => j[0] === adj[0] && j[1] === adj[1] && j[2] === p[2]) &&
          !side.some((j) => j[0] === p[0] && j[1] === p[1])
        ) {
          changed = true;
          side.push(p);
          continue outer;
        }
      }
      newPerim.push(p);
    }
    if (newPerim.length) {
      if (changed) {
        workingPerim = newPerim;
      } else {
        sides.push([newPerim[0]]);
        workingPerim = newPerim.slice(1);
      }
    } else {
      break;
    }
  }

  sum += area.size * sides.length;
}

output(sum).forTest(1206).forActual(814302);
