import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split("").map((i) => (i === "A" ? -1 : Number(i))));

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

const resultsMap = new Map<string, { length: number; subsections: any }>();
function recursive(path: number[], depth: number) {
  if (depth === 0) return { subsections: { path }, length: path.length };
  const key = `${path}/${depth}`;
  if (!resultsMap.has(key)) {
    const subsections = [];
    let length = 0;

    let pos = -1;
    for (const char of path) {
      const result = recursive([...shortestOnDirectional(pos, char), -1], depth - 1);
      length += result.length;
      subsections.push(result);
      pos = char;
    }
    // const result = recursive(shortestOnDirectional(pos, -1), depth - 1);
    // length += result.length;
    // list.push(result.list);

    resultsMap.set(key, { length, subsections });
  }
  return resultsMap.get(key)!;
}

for (const line of input) {
  let pos = -1;
  const path: number[] = [];
  for (const char of line) {
    path.push(...shortestOnNumeric(pos, char), -1);
    pos = char;
  }
  path.push(...shortestOnNumeric(pos, -1));
  const result = recursive(path, 25);
  console.log(result);

  const numericPart = Number(line.filter((i) => i !== -1).join(""));
  score += numericPart * result.length;
}

output(score).forTest(154115708116294).forActual(205620604017764);
