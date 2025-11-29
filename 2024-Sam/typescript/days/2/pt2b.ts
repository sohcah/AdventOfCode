import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(/\s+/).map(Number));

let valid = 0;

for (const oRow of input) {
  for (let skipped = 0; skipped < oRow.length; skipped++) {
    const row = oRow.toSpliced(skipped, 1);
    let rowValid = true;
    let sign = null;
    for (let i = 0; i < row.length - 1; i++) {
      const diff = row[i] - row[i + 1];
      const absDiff = Math.abs(diff);
      if (absDiff < 1 || absDiff > 3) {
        rowValid = false;
        break;
      }
      if (sign === null) sign = Math.sign(diff);
      if (Math.sign(diff) !== sign) {
        rowValid = false;
        break;
      }
    }
    if (rowValid) {
      valid++;
      break;
    }
  }
}

output(valid).forTest(4).forActual(296);
