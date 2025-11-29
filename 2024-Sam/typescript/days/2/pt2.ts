import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(/\s+/).map(Number));
// console.log(input);

let valid = 0;

for (const oRow of input) {
  for (let skipped = 0; skipped < oRow.length; skipped++) {
    const row = [...oRow];
    row.splice(skipped, 1);
    let rowValid = 0;
    let sign = null;
    let prev = row[0];
    for (let i = 1; i < row.length; i++) {
      const diff = prev - row[i];
      const absDiff = Math.abs(diff);
      if (absDiff < 1 || absDiff > 3) {
        rowValid++;
        continue;
      }
      if (sign === null) sign = Math.sign(diff);
      if (Math.sign(diff) !== sign) {
        rowValid++;
        continue;
      }
      prev = row[i];
    }
    // console.log(i, rowValid);
    if (rowValid < 1) {
      valid++;
      break;
    }
  }
}

output(valid).forTest(4).forActual(296);
