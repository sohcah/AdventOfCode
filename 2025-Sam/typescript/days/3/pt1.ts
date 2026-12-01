import { output, loadLines } from "aocutils";

const input = loadLines();

let sum = 0;

for (const line of input) {
  const digits = line.chars.map(i => i.num);

  let max = 0;

  for (let i = 0; i < digits.length - 1; i++) {
    for (let j = i + 1; j < digits.length; j++) {
       max = Math.max(digits[i] * 10 + digits[j], max);
    }
  }

  sum += max;
}

output(sum).forTest(357).forActual(17405);
