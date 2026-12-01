import { output, loadTrimmed } from "aocutils";

// Regex approach (credit to __monitor__ for suggestion)

const input = loadTrimmed()
  .split(",")
  .map((i) => i.split("-").map(Number));

let sum = 0;

for (const [min, max] of input) {
  outer: for (let id = min; id <= max; id++) {
    const digits = Math.floor(Math.log10(id) + 1);
    for (let splitCount = 2; splitCount <= digits; splitCount++) {
      const len = digits / splitCount;
      if (len !== Math.floor(len)) continue;
      const len10 = 10 ** len;
      let section = id % len10;
      let valid = true;
      for (let i = 1; i < splitCount; i++) {
        const j = Math.floor(id / (len10 ** i)) % len10;
        // console.info(j, section);
        if (section !== j) {
          valid = false;
          break;
        }
        // sectionSum += section * (10 ** (i * len));
      }
      // console.info(id, section, valid);
      if (valid) {
        sum += id;
        continue outer;
      }
    }
  }
}

output(sum).forTest(4174379265).forActual(31680313976);
