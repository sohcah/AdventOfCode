import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed().split("\n\n");
const rawGrid = input[0].lns.map((i) => i.split(""));
const moves = input[1].replace(/\n/g, "").split("");

const HEIGHT = rawGrid.length;
const WIDTH = rawGrid[0].length * 2;

const START_ROW = rawGrid.findIndex((i) => i.includes("@"));
const START_COL = rawGrid[START_ROW].indexOf("@") * 2;

const grid = new Array(HEIGHT).fill(0).map((_, row) =>
  new Array(WIDTH / 2)
    .fill(0)
    .map((_, c) => c)
    .flatMap((col) =>
      rawGrid[row][col] === "#"
        ? [2, 2]
        : rawGrid[row][col] === "@" || rawGrid[row][col] === "."
          ? [0, 0]
          : [3, 4]
    )
);

function logGrid() {
  for (let r = 0; r < HEIGHT; r++) {
    let line = "";
    for (let c = 0; c < WIDTH; c++) {
      line +=
        grid[r][c] === 2
          ? "#"
          : grid[r][c] === 3
            ? "["
            : grid[r][c] === 4
              ? "]"
              : row === r && col === c
                ? "@"
                : ".";
    }
    console.log(line);
  }
  console.log(" ");
}

function* iterablePush(
  r: number,
  c: number,
  mr: number,
  mc: number,
  visited: Set<number>
): Generator<[number, number] | false> {
  if (visited.has(r * 100 + c)) return;
  visited.add(r * 100 + c);
  const t = grid[r][c];
  switch (t) {
    case 0:
      return;
    case 2:
      yield false;
      return;
    case 3:
      yield [r, c];
      yield* iterablePush(r, c + 1, mr, mc, visited);
      if (mc !== 1) {
        yield* iterablePush(r + mr, c + mc, mr, mc, visited);
      }
      return;
    case 4:
      yield [r, c];
      yield* iterablePush(r, c - 1, mr, mc, visited);
      if (mc !== -1) {
        yield* iterablePush(r + mr, c + mc, mr, mc, visited);
      }
      return;
  }
}

let row = START_ROW;
let col = START_COL;
// logGrid();
for (const move of moves) {
  let mc = 0;
  let mr = 0;
  switch (move) {
    case ">":
      mc = 1;
      break;
    case "<":
      mc = -1;
      break;
    case "v":
      mr = 1;
      break;
    case "^":
      mr = -1;
      break;
    default:
      throw new Error(`aaaaa: '${move}'`);
  }
  if (grid[row + mr][col + mc] === 0) {
    row += mr;
    col += mc;
  } else {
    let hasMoved = true;
    // console.log(row, mr, col, mc, move);
    let moveBoxes: [number, number, number][] = [];
    const visited = new Set<number>();
    for (const m of iterablePush(row + mr, col + mc, mr, mc, visited)) {
      if (m === false) {
        hasMoved = false;
        moveBoxes = [];
        break;
      }
      moveBoxes.push([m[0], m[1], grid[m[0]][m[1]]]);;
    }
    // console.log(moveBoxes);
    for (const [r, c] of moveBoxes) {
      grid[r][c] = 0;
    }
    for (const [r, c, v] of moveBoxes) {
      grid[r + mr][c + mc] = v;
    }
    // for (
    //   let r = row + mr, c = col + mc;
    //   r > 0 && r < HEIGHT - 1 && c > 0 && c < WIDTH - 1;
    //   r += mr, c += mc
    // ) {
    //   // console.log(r, c, grid[r][c]);
    //   if (grid[r][c] === 2) break;
    //   if (grid[r][c] === 0) {
    //     grid[r][c] = 1;
    //     grid[row + mr][col + mc] = 0;
    //     hasMoved = true;
    //     break;
    //   }
    // }
    // console.log("hasMoved", hasMoved);
    if (hasMoved) {
      row += mr;
      col += mc;
    }
  }
  // console.log(move);
  // logGrid();
}
// logGrid();

let score = 0;
for (let r = 0; r < HEIGHT; r++) {
  for (let c = 0; c < WIDTH; c++) {
    if (grid[r][c] === 3) score += r * 100 + c;
  }
}

output(score).forTest(9021).forActual(1519202);
