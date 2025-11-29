import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(/\s+/).map(Number));
// console.log(input);

let valid = 0;

for (const row of input) {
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
  if (rowValid) valid++;
}

output(valid).forTest(2).forActual(220);
