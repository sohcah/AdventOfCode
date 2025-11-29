import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(/:? /g).map(Number));
// console.log(input);

const OPS = {
  "+": (a, b) => a + b,
  "*": (a, b) => a * b,
  "||": (a, b) => Number(String(a) + String(b)),
} satisfies Record<string, (a: number, b: number) => number>;

let sum = 0;
for (const [target, ...numbers] of input) {
  // console.log(target, numbers);
  const operators = numbers.length - 1;
  let options: (keyof typeof OPS)[][] = [[]];
  for (let i = 0; i < operators; i++) {
    options = options.flatMap((i) =>
      (Object.keys(OPS) as (keyof typeof OPS)[]).map((o) => [...i, o])
    );
  }
  let anyValid = false;
  for (const option of options) {
    let n = numbers[0];
    for (let i = 0; i < option.length; i++) {
      n = OPS[option[i]](n, numbers[i + 1]);
    }
    if (n === target) {
      anyValid = true;
      break;
    }
  }
  if (anyValid) sum += target;
}

output(sum).forTest(11387);
