import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split("").map((i) => (i === "A" ? -1 : Number(i))));
// console.log(input);

// function bestPermutation(start: number, path: number[]) {
//   const p = path.toSorted((a,b) => b - a);
//   console.log(p);
//   return p;
// }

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
    if (grid[row][col] === -2) throw new Error(`HIT ERR ${path.slice(0, i + 1)}`);
    i++;
  }

  if (grid === numericGrid) {
    return newPath.map((i) => (i === -1 ? "A" : String(i))).join("");
  }

  return newPath.map((i) => "^>v<"[i] || "A").join("");
};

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

  for (let i = endRow; i < startRow; i++) {
    moveArray.push(0);
  }
  for (let i = endCol; i < startCol; i++) {
    if (startRow === 3 && endCol === 0) {
      moveArray.push(3);
    } else {
      moveArray.unshift(3);
    }
  }
  for (let i = startCol; i < endCol; i++) {
    moveArray.push(1);
  }
  for (let i = startRow; i < endRow; i++) {
    if (endRow === 3 && startCol === 0) {
      moveArray.push(2);
    } else {
      moveArray.unshift(2);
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
  if (!(startRow === 0 && endCol === 0)) {
    for (let i = endCol; i < startCol; i++) {
      moveArray.push(3);
    }
  }
  for (let i = startRow; i < endRow; i++) {
    moveArray.push(2);
  }
  if (!(endRow === 0 && startCol === 0)) {
    for (let i = endRow; i < startRow; i++) {
      moveArray.push(0);
    }
  }
  for (let i = startCol; i < endCol; i++) {
    moveArray.push(1);
  }
  if (endRow === 0 && startCol === 0) {
    for (let i = endRow; i < startRow; i++) {
      moveArray.push(0);
    }
  }
  if (startRow === 0 && endCol === 0) {
    for (let i = endCol; i < startCol; i++) {
      moveArray.push(3);
    }
  }

  return moveArray;
}

let score = 0;

const resultsMap = new Map<string, number>();
function recursive(path: number[], depth: number) {
  if (depth === 0) return path.length;
  const key = `${path}/${depth}`;
  if (!resultsMap.has(key)) {
    let length = 0;
    console.log(key);

    const newPathFull = [];

    let pos = -1;
    for (const char of path) {
      const newPath = [...shortestOnDirectional(pos, char), -1];
      length += recursive(newPath, depth - 1);
      pos = char;
      newPathFull.push(...newPath);
    }
    length += recursive(shortestOnDirectional(pos, -1), depth - 1);
    newPathFull.push(...shortestOnDirectional(pos, -1));

    const npf = newPathFull.map((i) => "^>v<"[i] || "A").join("");
    // console.log(npf);
    // console.log(evaluate(npf));
    evaluate(npf);

    resultsMap.set(key, length);
  }
  return resultsMap.get(key)!;
}

for (const line of input) {
  let pos = -1;
  // console.log(pos);
  const path: number[] = [];
  for (const char of line) {
    path.push(...shortestOnNumeric(pos, char), -1);
    pos = char;
  }
  path.push(...shortestOnNumeric(pos, -1));
  const length = recursive(path, 25);
  evaluate(path.map((i) => "^>v<"[i] || "A").join(""), numericGrid);
  // for (let i = 0; i < 2; i++) {
  //   // console.log(i, path.length);
  //
  //   // console.log("PA", path.map((i) => "^>v<"[i] || "A").join(""));
  //   const nextPath: number[] = [];
  //   pos = -1;
  //   for (const char of path) {
  //     nextPath.push(...shortestOnDirectional(pos, char), -1);
  //     pos = char;
  //   }
  //   nextPath.push(...shortestOnDirectional(pos, -1));
  //   path = nextPath;
  // }

  const numericPart = Number(line.filter((i) => i !== -1).join(""));
  console.log(path.length, numericPart);
  console.log(length, numericPart);
  score += numericPart * length;
  // break;
}

// 169635511826326 too low
// 241775227789906 too high
// 233765108636892 too high
// 233490962379162 not the right answer
// 205620604017764

if (score <= 169635511826326) console.log("TOO LOW");
if (score >= 233765108636892) console.log("TOO HIGH");
if (score === 233490962379162) console.log("NOT RIGHT");

output(score).forTest(126384).forActual(164960);
