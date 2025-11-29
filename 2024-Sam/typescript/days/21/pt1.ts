import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split("").map((i) => (i === "A" ? -1 : Number(i))));
// console.log(input);

// function bestPermutation(start: number, path: number[]) {
//   const p = path.toSorted((a,b) => b - a);
//   console.log(p);
//   return p;
// }

const numericGrid = [
  [7, 8, 9],
  [4, 5, 6],
  [1, 2, 3],
  [-2, 0, -1],
];
function shortestOnNumeric(from: number, to: number) {
  const startRow = numericGrid.findIndex((i) => i.includes(from));
  const startCol = numericGrid[startRow].indexOf(from);
  const endRow = numericGrid.findIndex((i) => i.includes(to));
  const endCol = numericGrid[endRow].indexOf(to);
  const moveArray: number[] = [];

  for (let i = startCol; i < endCol; i++) {
    moveArray.push(1);
  }
  for (let i = endRow; i < startRow; i++) {
    moveArray.push(0);
  }
  for (let i = startRow; i < endRow; i++) {
    if (endRow === 3 && startCol === 0) {
      moveArray.push(2);
    } else {
      moveArray.unshift(2);
    }
  }
  for (let i = endCol; i < startCol; i++) {
    if (startRow === 3 && endCol === 0) {
      moveArray.push(3);
    } else {
      moveArray.unshift(3);
    }
  }

  return moveArray;
}

/*
    +---+---+
    | ^ | A |
+---+---+---+
| < | v | > |
+---+---+---+
 */
const directionalGrid = [
  [-2, 0, -1],
  [3, 2, 1],
];
function shortestOnDirectional(from: number, to: number) {
  const startRow = directionalGrid.findIndex((i) => i.includes(from));
  const startCol = directionalGrid[startRow].indexOf(from);
  const endRow = directionalGrid.findIndex((i) => i.includes(to));
  const endCol = directionalGrid[endRow].indexOf(to);
  const moveArray: number[] = [];
  for (let i = startCol; i < endCol; i++) {
    moveArray.push(1);
  }
  for (let i = endRow; i < startRow; i++) {
    moveArray.push(0);
  }
  for (let i = startRow; i < endRow; i++) {
    if (endRow === 0 && startCol === 0) {
      moveArray.push(2);
    } else {
      moveArray.unshift(2);
    }
  }
  for (let i = endCol; i < startCol; i++) {
    if (startRow === 0 && endCol === 0) {
      moveArray.push(3);
    } else {
      moveArray.unshift(3);
    }
  }

  return moveArray;
}

let score = 0;

const evaluate = (path: string, grid = directionalGrid) => {
  const pathArr = path.split("").map(
    (i) =>
      ({
        "<": 3,
        v: 2,
        ">": 1,
        "^": 0,
        A: -1,
      })[i]
  );
  let row = grid === numericGrid ? 3 : 0;
  let col = 2;
  const newPath: number[] = [];
  let i = 0;
  for (const move of pathArr) {
    if (move === -1) newPath.push(grid[row][col]);
    if (move === 3) col--;
    if (move === 2) row++;
    if (move === 1) col++;
    if (move === 0) row--;
    if (grid[row][col] === -2) console.warn("HIT ERR", path.slice(0, i + 1));
    i++;
  }

  if (grid === numericGrid) {
    return newPath.map((i) => i === -1 ? "A" : String(i)).join("");
  }

  return newPath.map((i) => "^>v<"[i] || "A").join("");
};

const expected = [
  // "<vA<AA>>^AvAA<^A>A<v<A>>^AvA^A<vA>^A<v<A>^A>AAvA^A<v<A>A>^AAAvA<^A>A",
  // "<v<A>>^AAAvA^A<vA<AA>>^AvAA<^A>A<v<A>A>^AAAvA<^A>A<vA>^A<A>A",
  // "<v<A>>^A<vA<A>>^AAvAA<^A>A<v<A>>^AAvA^A<vA>^AA<A>A<v<A>A>^AAAvA<^A>A",
  // "<v<A>>^AA<vA<A>>^AAvAA<^A>A<vA>^A<A>A<vA>^A<A>A<v<A>A>^AAvA<^A>A",
  // "<v<A>>^AvA^A<vA<AA>>^AAvA<^A>AAvA^A<vA>^AA<A>A<v<A>A>^AAAvA<^A>A",
];

for (const line of input) {
  let pos = -1;
  // console.log(pos);
  let path: number[] = [];
  for (const char of line) {
    path.push(...shortestOnNumeric(pos, char), -1);
    pos = char;
  }
  path.push(...shortestOnNumeric(pos, -1));
  for (let i = 0; i < 2; i++) {
    // console.log("PA", path.map((i) => "^>v<"[i] || "A").join(""));
    const nextPath: number[] = [];
    pos = -1;
    for (const char of path) {
      nextPath.push(...shortestOnDirectional(pos, char), -1);
      pos = char;
    }
    nextPath.push(...shortestOnDirectional(pos, -1));
    path = nextPath;
  }
  // console.log("<v<A>>^AvA^A<vA<AA>>^AAvA<^A>AAvA^A<vA>^AA<A>A<v<A>A>^AAAvA<^A>A");

  const exp = expected.shift() ?? "";
  console.log("EXP:", exp);
  console.log("ACT:", path.map((i) => "^>v<"[i] || "A").join(""));
  console.log("EXP:", evaluate(exp));
  console.log("ACT:", evaluate(path.map((i) => "^>v<"[i] || "A").join("")));
  console.log("EXP:", evaluate(evaluate(exp)));
  console.log("ACT:", evaluate(evaluate(path.map((i) => "^>v<"[i] || "A").join(""))));
  console.log("EXP:", evaluate(evaluate(evaluate(exp)), numericGrid));
  console.log("ACT:", evaluate(evaluate(evaluate(path.map((i) => "^>v<"[i] || "A").join(""))), numericGrid));
  // console.log(evaluate(path.map((i) => "^>v<"[i] || "A").join("")));

  const numericPart = Number(line.filter((i) => i !== -1).join(""));
  console.log(path.length, numericPart);
  score += numericPart * path.length;
  // break;
}

output(score).forTest(126384);
