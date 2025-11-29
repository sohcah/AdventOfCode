import {
  output,
  loadLines,
  gridPositions,
  mKey2,
  adjacentPositions,
  adjacentPositionsWithoutDiagonals,
} from "aocutils";

const origInput = loadLines().map((i) => i.split(""));
const input = [
  new Array(origInput[0].length + 2).fill("#"),
  ...origInput.map((i) => ["#", ...i, "#"]),
  new Array(origInput[0].length + 2).fill("#"),
];
console.log(input);

const visited = new Set<bigint>();

function traverse(
  i: number,
  j: number,
  dir: number,
  target: string,
  area: Set<bigint>,
  perim: [number, number, number][]
) {
  const key = mKey2(i, j);
  // const key = `${i},${j}`;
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
  // const key = `${startPos[0]},${startPos[1]}`;
  const key = mKey2(startPos[0], startPos[1]);
  if (visited.has(key)) continue;
  if (input[startPos[0]][startPos[1]] === "#") continue;
  const area = new Set<bigint>();
  const perim: [number, number, number][] = [];
  traverse(startPos[0], startPos[1], 0, input[startPos[0]][startPos[1]], area, perim);
  console.log(input[startPos[0]][startPos[1]], area.size, perim.length);
  // console.log(perim);

  // const processed = new Set<bigint>();
  // sum += area.size * perim.length;

  const sides: [number, number, number][][] = [[perim[0]]];

  let workingPerim = perim.slice(1);

  while (true) {
    const newPerim: [number, number, number][] = [];
    let changed = false;
    outer: for (const p of workingPerim) {
      for (const adj of adjacentPositionsWithoutDiagonals(input, p[0], p[1])) {
        const side = sides.find(
          (i) =>
            i.some((j) => j[0] === adj[0] && j[1] === adj[1] && j[2] === p[2]) &&
            !i.some((j) => j[0] === p[0] && j[1] === p[1])
        );
        if (side) {
          // if (side.length === 1) {
          changed = true;
          side.push(p);
          continue outer;
          // }
          // const sideDelta = [Math.sign(Math.abs(side[0][0] - side[1][0])), Math.sign(Math.abs(side[0][1] - side[1][1]))];
          // const currentDelta = [Math.sign(Math.abs(side[0][0] - p[0])), Math.sign(Math.abs(side[0][1] - p[1]))];
          // if (sideDelta[0] === currentDelta[0] && sideDelta[1] === currentDelta[1]) {
          //   side.push(p);
          //   continue outer;
          // }
        }
      }
      newPerim.push(p);
      // sides.push([p]);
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
  console.log(sides.length);
  if (input[startPos[0]][startPos[1]] === "J") {
    console.log(sides);
  }
  // console.log(sides);
  sum += area.size * sides.length;
  // // traversePerim()
}

output(sum).forTest(1206).forActual(814302);
