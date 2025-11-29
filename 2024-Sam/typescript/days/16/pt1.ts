import { output, loadLines } from "aocutils";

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

function logGrid() {
  for (let r = 0; r < HEIGHT; r++) {
    let line = "";
    for (let c = 0; c < WIDTH; c++) {
      line +=
        grid[r][c] === 1 ? "#" : row === r && col === c ? [">", "v", "<", "^"][rotation] : ".";
    }
    console.log(line);
  }
  console.log("\n");
}

const row = START_ROW;
const col = START_COL;
const rotation = 0;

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

// logGrid();

let minPath = Infinity;
for (const path of bfs(START_ROW, START_COL, 0, 0, [], new Map())) {
  console.log(path);
  minPath = Math.min(minPath, path);
}

output(minPath).forTest(1);
