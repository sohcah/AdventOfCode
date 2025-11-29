import { output, loadLines, loadTrimmed } from "aocutils";

const input = loadTrimmed()
  .split("\n\n")
  .map((i) => i.split("\n"));
// console.log(input);

const keys = input
  .filter((i) => i[0].includes("."))
  .map((key) => {
    const columns: number[] = [];
    for (let i = 0; i < key[0].length; i++) {
      let count = -1;
      for (let j = key.length - 1; j >= 0; j--) {
        if (key[j][i] === "#") count++;
      }
      columns.push(count);
    }
    return columns;
  });
const locks = input
  .filter((i) => !i[0].includes("."))
  .map((lock) => {
    const columns: number[] = [];
    for (let i = 0; i < lock[0].length; i++) {
      let count = -1;
      for (let j = 0; j < lock.length; j++) {
        if (lock[j][i] === "#") count++;
      }
      columns.push(count);
    }
    return columns;
  });

// console.log(locks);
// console.log(keys);

let count = 0;
for (const lock of locks) {
  for (const key of keys) {
    // console.log(key, lock);
    if (key.every((i, n) => i + lock[n] <= 5)) count++;
  }
}

output(count).forTest(3).forActual(3155);
