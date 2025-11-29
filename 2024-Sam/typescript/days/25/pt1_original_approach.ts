import {output, loadLines, loadTrimmed} from "aocutils";

const input = loadTrimmed().split("\n\n").map(i => i.split("\n"));
// console.log(input);

const keys = input.filter(i => i[0].includes("."));
const locks = input.filter(i => !i[0].includes("."));

// console.log(locks);
// console.log(keys);

let count = 0;
for (const key of keys) {
  for (const lock of locks) {
    let blocked = false;
    outer: for (let i = 0; i < lock.length; i++) {
      for (let j = 0; j < lock[i].length; j++) {
        if (lock[i][j] === "#" && key[i][j] === "#") {
          blocked = true;
          break outer;
        }
      }
    }
    // console.log(blocked);
    if (!blocked) count++;
  }
}

output(count).forTest(1);
