import { output, loadLines } from "aocutils";

const input = loadLines();
// console.log(input);

let sum = 0;

for (const line of input) {
  const digits = line.chars.map((i, n) => i.num);

  const maxDigits = new Array(12).fill(-1);

  for (let digit = 0; digit < 12; digit++){
    const start = (maxDigits[digit - 1] ?? -1) + 1;
    const end =  digits.length - (12 - digit);
    for (let i = start; i <= end; i++) {
      if (maxDigits[digit] === -1 || digits[i] > digits[maxDigits[digit]]) {
        maxDigits[digit] = i;
      }
    }
  }

  const n = Number(maxDigits.map(i => digits[i]).join(""));

  sum += n;
}

output(sum).forTest(3121910778619).forActual(171990312704598);
