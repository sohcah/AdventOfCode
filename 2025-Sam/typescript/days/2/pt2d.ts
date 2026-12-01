import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed()
  .split(",")
  .map((i) => i.split("-"));

let sum = 0;

for (const line of input) {
  const [min, max] = line.map(Number);
  // console.info(Number(max) - Number(min));
  outer: for (let id = min; id <= max; id++) {
    const idStr = id.toString();
    // console.log(idStr);
    for (let i = 1; i < idStr.length; i++) {
      if (idStr.length % i !== 0) continue;
      let valid = true;
      const base = idStr.slice(0, i);
      for (let j = i; j < idStr.length; j += i) {
        if (base !== idStr.slice(j, j + i)) {
          valid = false;
          break;
        }
      }
      if (valid) {
        sum += id;
        continue outer;
      }
    }
  }
}

output(sum).forTest(4174379265).forActual(31680313976);
