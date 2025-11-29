import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(/:? /g).map(Number));

function permutate(numbers: number[], index: number, sum: number, target: number): boolean {
  const a = sum;
  const b = numbers[index];
  const last = index === numbers.length - 1;
  for (let i = 0; i < 3; i++) {
    let newSum;
    switch (i) {
      case 0:
        newSum = a + b;
        break;
      case 1:
        newSum = a * b;
        break;
      case 2:
        newSum = a * 10 ** Math.floor(Math.log10(b) + 1) + b;
        break;
      default:
        throw new Error();
    }
    if (last) {
      if (newSum === target) return true;
      continue;
    }
    if (permutate(numbers, index + 1, newSum, target)) return true;
  }
  return false;
}

let sum = 0;
for (const [target, ...numbers] of input) {
  if (permutate(numbers, 1, numbers[0], target)) sum += target;
}

output(sum).forTest(11387).forActual(328790210468594);
