import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed().split(",").map(i => i.split("-"));

const ids = [];

for (const line of input) {
  const [min, max] = line.map(Number);
  // console.info(Number(max) - Number(min));
  outer: for (let id = min; id <= max; id++) {
    const idStr = id.toString();
    // console.log(idStr);
    for (let i = 1; i < idStr.length; i++) {
      if (idStr.length % i !== 0) continue;
      let valid = true;
      for (let j = 0; j < (idStr.length / i) - 1; j++) {
        // console.log(i * j, i * j + i, i * j + i + i);
        if (idStr.slice(i * j, i * j + i) !== idStr.slice(i * j + i, i * j + i + i)) valid = false;
      }
      // console.log(idStr, i, valid);
      if (valid) {
        ids.push(id);
        continue outer;
      }
    }
  }
}

console.info(ids.join("\n"));

output(ids.sum).forTest(4174379265);
