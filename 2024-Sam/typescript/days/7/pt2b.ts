import { output, loadLines, cached } from "aocutils";

const input = loadLines().map((i) => i.split(/:? /g).map(Number));
// console.log(input);

const OPS = {
  "+": (a, b) => a + b,
  "*": (a, b) => a * b,
  "||": (a, b) => a * 10 ** Math.floor(Math.log10(b) + 1) + b,
} satisfies Record<string, (a: number, b: number) => number>;

const getOptions = cached<
  (operators: number) => (keyof typeof OPS)[][],
  [number],
  (keyof typeof OPS)[][]
>((operators: number) => {
  let options: (keyof typeof OPS)[][] = [[]];
  for (let i = 0; i < operators; i++) {
    options = options.flatMap((i) =>
      (Object.keys(OPS) as (keyof typeof OPS)[]).map((o) => [...i, o])
    );
  }
  return options;
});

let sum = 0;
for (const [target, ...numbers] of input) {
  const operators = numbers.length - 1;
  const options = getOptions(operators);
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

output(sum).forTest(11387).forActual(328790210468594);
