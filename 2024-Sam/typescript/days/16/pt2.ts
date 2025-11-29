import { output, loadLines } from "aocutils";
import { PriorityQueue } from "@datastructures-js/priority-queue";

const rawGrid = loadLines().map((i) => i.split(""));
// console.log(rawGrid);

const HEIGHT = rawGrid.length;
const WIDTH = rawGrid[0].length;

const START_ROW = rawGrid.findIndex((i) => i.includes("S"));
const START_COL = rawGrid[START_ROW].indexOf("S");
const END_ROW = rawGrid.findIndex((i) => i.includes("E"));
const END_COL = rawGrid[END_ROW].indexOf("E");

console.log(END_ROW, END_COL);

const grid = new Array(HEIGHT)
  .fill(0)
  .map((_, row) => new Array(WIDTH).fill(0).map((_, col) => (rawGrid[row][col] === "#" ? 1 : 0)));

function* bfs(
  row: number,
  col: number,
  rotation: number,
  score: number,
  path: number[],
  min: Map<number, number>
): Generator<number> {
  const key = (row * WIDTH + col) * 4 + rotation;
  if (path.includes(key)) return;
  if (grid[row]?.[col] !== 0) return;
  if (min.has(key) && min.get(key)! <= score) return;
  min.set(key, score);
  // console.log(row, col, rotation);
  // console.log(row, col, rotation);
  if (row === END_ROW && col === END_COL) {
    yield score;
    return;
  }
  let mc = 0;
  let mr = 0;
  switch (rotation) {
    case 0:
      mc = 1;
      break;
    case 2:
      mc = -1;
      break;
    case 1:
      mr = 1;
      break;
    case 3:
      mr = -1;
      break;
    default:
      throw new Error(`aaaaa: '${rotation}'`);
  }
  const newRow = row + mr;
  const newCol = col + mc;
  path.push(key);
  yield* bfs(newRow, newCol, rotation, score + 1, path, min);
  yield* bfs(row, col, (rotation + 1) % 4, score + 1000, path, min);
  yield* bfs(row, col, (rotation + 3) % 4, score + 1000, path, min);
  path.pop();
}

const mins = new Map<number, number>();

let paths = [{ row: START_ROW, col: START_COL, rotation: 0, score: 0, path: [] as number[] }];

let minScore = Infinity;
const minSpots = new Set<number>();

while (paths.length) {
  const newPaths: typeof paths = [];
  // console.log(paths.length);
  for (const path of paths) {
    const key = (path.row * WIDTH + path.col) * 4 + path.rotation;
    if (grid[path.row]?.[path.col] !== 0) continue;
    if (mins.has(key) && mins.get(key)! < path.score) continue;
    if (path.score > minScore) continue;
    mins.set(key, path.score);

    if (path.row === END_ROW && path.col === END_COL) {
      // console.log(path.score);
      if (minScore < path.score) continue;
      const finalPath = path.path.concat([path.row * WIDTH + path.col]);
      if (minScore > path.score) {
        minScore = path.score;
        minSpots.clear();
      }
      for (const p of finalPath) minSpots.add(p);
      continue;
    }
    let mc = 0;
    let mr = 0;
    switch (path.rotation) {
      case 0:
        mc = 1;
        break;
      case 2:
        mc = -1;
        break;
      case 1:
        mr = 1;
        break;
      case 3:
        mr = -1;
        break;
      default:
        throw new Error(`aaaaa: '${path.rotation}'`);
    }
    const newRow = path.row + mr;
    const newCol = path.col + mc;
    const nextPath = path.path.concat([path.row * WIDTH + path.col]);
    newPaths.push({
      row: newRow,
      col: newCol,
      rotation: path.rotation,
      score: path.score + 1,
      path: nextPath,
    });
    newPaths.push({
      row: path.row,
      col: path.col,
      rotation: (path.rotation + 1) % 4,
      score: path.score + 1000,
      path: nextPath,
    });
    newPaths.push({
      row: path.row,
      col: path.col,
      rotation: (path.rotation + 3) % 4,
      score: path.score + 1000,
      path: nextPath,
    });
  }
  paths = newPaths;
}

output(minSpots.size).forTest(1);
