import { output, loadLines, loadTrimmed } from "aocutils";

const input = loadTrimmed().split("\n\n");
const rawGrid = input[0].lns.map((i) => i.split(""));
const moves = input[1].replace(/\n/g, "").split("");

const HEIGHT = rawGrid.length;
const WIDTH = rawGrid[0].length;

const START_ROW = rawGrid.findIndex((i) => i.includes("@"));
const START_COL = rawGrid[START_ROW].indexOf("@");

const grid = new Array(HEIGHT)
  .fill(0)
  .map((_, row) =>
    new Array(WIDTH)
      .fill(0)
      .map((_, col) =>
        rawGrid[row][col] === "#"
          ? 2
          : rawGrid[row][col] === "@" || rawGrid[row][col] === "."
            ? 0
            : 1
      )
  );

function logGrid() {
  for (let r = 0; r < HEIGHT; r++) {
    let line = "";
    for (let c = 0; c < WIDTH; c++) {
      line += grid[r][c] === 2 ? "#" : grid[r][c] ? "O" : row === r && col === c ? "@" : ".";
    }
    console.log(line);
  }
  console.log("\n");
}

let row = START_ROW;
let col = START_COL;
logGrid();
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
    let hasMoved = false;
    // console.log(row, mr, col, mc, move);
    for (
      let r = row + mr, c = col + mc;
      r > 0 && r < HEIGHT - 1 && c > 0 && c < WIDTH - 1;
      r += mr, c += mc
    ) {
      // console.log(r, c, grid[r][c]);
      if (grid[r][c] === 2) break;
      if (grid[r][c] === 0) {
        grid[r][c] = 1;
        grid[row + mr][col + mc] = 0;
        hasMoved = true;
        break;
      }
    }
    // console.log("hasMoved", hasMoved);
    if (hasMoved) {
      row += mr;
      col += mc;
    }
  }
}
logGrid();

let score = 0;
for (let r = 0; r < HEIGHT; r++) {
  for (let c = 0; c < WIDTH; c++) {
    if (grid[r][c] === 1) score += r * 100 + c;
  }
}

output(score).forTest(10092).forActual(1490942);
