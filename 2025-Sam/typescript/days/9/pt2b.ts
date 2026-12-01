import { output, loadLines, IS_TEST, range } from "aocutils";

const rawInput = loadLines().map((i) => i.split(",").map(Number));
// console.log(rawInput);

const xMap = new Map([...new Set(rawInput.map(i => i[0]))].asc.map((i, n) => [i, n * 2]));
const yMap = new Map([...new Set(rawInput.map(i => i[1]))].asc.map((i, n) => [i, n * 2]));

const input = rawInput.map(i => [xMap.get(i[0])!, yMap.get(i[1])!, i[0], i[1]]);
// console.log(input);

const GRID_SIZE = Math.max(xMap.size, yMap.size) * 2;

// let svgPath = `M ${input[input.length - 1][0]} ${input[input.length - 1][1]}`;

const size = GRID_SIZE * GRID_SIZE;
const grid1 = new Uint8Array(size).fill(0);

const gridAt = (n: number) => {
  return grid1[n];
}

const setGridAt = (n: number, v: number) => {
  grid1[n] ||= v;
}

{
  const printGrid = () => {
    for (let y = 0; y < GRID_SIZE; y++) {
      let line = "";
      for (let x = 0; x < GRID_SIZE; x++) {
        line += gridAt(x * GRID_SIZE + y) || '.';
      }
      console.log(line);
    }
  };

  for (let i = 0; i < input.length; i++) {
    const a = input[i];
    setGridAt(a[0] * GRID_SIZE + a[1], 1);

    // svgPath += ` L ${a[0]} ${a[1]}`;

    // if (i === input.length - 1) continue;
    const next = input[i + 1] || input[0];
    if (next[0] !== a[0]) {
      for (const newX of range(a[0], next[0], Math.sign(next[0] - a[0]))) {
        // console.log("newX", newX);
        setGridAt(newX * GRID_SIZE + a[1], 2);
      }
    } else {
      for (const newY of range(a[1], next[1], Math.sign(next[1] - a[1]))) {
        setGridAt(a[0] * GRID_SIZE + newY, 2);
      }
    }
  }
  if (IS_TEST) printGrid();
}

// console.info(svgPath);

let ans = 0;
let ansIndex = null;

const isValid = (i: number, j: number) => {
  const a = input[i];
  const b = input[j];
  let v = !input.some(
    (k, n) =>
      n !== i &&
      n !== j &&
      k[0] > Math.min(a[0], b[0]) &&
      k[0] < Math.max(a[0], b[0]) &&
      k[1] > Math.min(a[1], b[1]) &&
      k[1] < Math.max(a[1], b[1])
      // &&
      // ((k[0] > Math.min(a[0], b[0]) && k[0] < Math.max(a[0], b[0])) ||
      //   (k[1] > Math.min(a[1], b[1]) && k[1] < Math.max(a[1], b[1])))
  );
  // console.info(i, j, a, b, v);
  if (!v) return false;
  const centerX = Math.floor((a[0] + b[0]) / 2);
  const centerY = Math.floor((a[1] + b[1]) / 2);
  let isValid2 = false;
  let lastWas = false;
  for (let x = 0; x < centerX; x++) {
    if (gridAt(x * GRID_SIZE + centerY) !== 0) {
      // console.info("toggle!");
      if (!lastWas) isValid2 = !isValid2;
      lastWas = true;
    } else {
      lastWas = false;
    }
  }
  // console.info(i, j, a, b, v, isValid2);
  if (!isValid2) return;

  let count1 = 0;
  for (let x = Math.min(a[0], b[0]) + 1; x < Math.max(a[0], b[0]); x++) {
    if (gridAt(x * GRID_SIZE + centerY) !== 0) count1++;
  }
  let count2 = 0;
  for (let y = Math.min(a[1], b[1]) + 1; y < Math.max(a[1], b[1]); y++) {
    if (gridAt(centerX * GRID_SIZE + y) !== 0) count2++;
  }

  // console.log(centerX, centerY, count1, count2);

  return count1 === 0 && count2 === 0;
};

// console.info(isValid(265, 249));

for (let i = 0; i < input.length; i++) {
  const a = input[i];
  for (let j = i + 1; j < input.length; j++) {
    const b = input[j];
    const area = (Math.abs(b[2] - a[2]) + 1) * (Math.abs(b[3] - a[3]) + 1);
    if (area > ans) {
      if (!isValid(i, j)) continue;

      ans = area;
      ansIndex = [i, j];
    }
  }
}

// console.info(svgPath + ` M ${input[ansIndex![0]][0]} ${input[ansIndex![0]][1]} L ${input[ansIndex![0]][0]} ${input[ansIndex![1]][1]} L ${input[ansIndex![1]][0]} ${input[ansIndex![1]][1]} L ${input[ansIndex![1]][0]} ${input[ansIndex![0]][1]} L ${input[ansIndex![0]][0]} ${input[ansIndex![0]][1]}`);


// printGrid()

//2931 40218
//2932 39158
//94607 48713

//answer is not 4555886208
//answer is not 1482292
//answer is not 778887792

output(ans).forTest(24).forActual(1574717268);
