import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(": ")[1]);
const instructions = input[3].split(",").map(Number);

// const a = [];

// let
let ans = Infinity;

const b = (A: number) => A % 8 ^ 2 ^ 7 ^ Math.floor(A / 2 ** (A % 8 ^ 2)) % 8;
// const b = (A: number) => A % 8 ^ 2 ^ 7 ^ Math.floor(A / 2 ** (A % 8 ^ 2));

function* recurse(ASoFar: number, index: number): Generator<number> {
  if (index === instructions.length) {
    console.log("RECURSED", ASoFar);
    yield ASoFar;
    return;
  }
  for (let A = ASoFar; A < ASoFar + 8; A++) {
    if (b(A) % 8 === instructions[instructions.length - 1 - index]) {
      console.log(index, ASoFar);
      yield* recurse(A * 8, index + 1);
    }
  }
}

for (let i = 0; i < 8 * 8; i++) {
  for (const opt of recurse(i, 0)) {
    ans = Math.min(opt, ans);
    // {
    //   let A = ans;
    //   let index = 0;
    //   do {
    //     A = Math.floor(A / 2 ** 3); // adv 3
    //     console.log(
    //       index,
    //       A,
    //       A % 8 ^ 2 ^ 7 ^ Math.floor(A / 2 ** (A % 8 ^ 2)) % 8,
    //       instructions[index++]
    //     );
    //     // if (out()) continue registerALoop; // out 5
    //   } while (A !== 0); // jnz 0
    // }
    // break;
  }
}

// {
//   let A = ans;
//   let index = 0;
//   do {
//     A = Math.floor(A / 2 ** 3); // adv 3
//     console.log(
//       index,
//       A,
//       A % 8 ^ 2 ^ 7 ^ Math.floor(A / 2 ** (A % 8 ^ 2)) % 8,
//       instructions[index++]
//     );
//     // if (out()) continue registerALoop; // out 5
//   } while (A !== 0); // jnz 0
// }

output(ans).forTest(117440);
