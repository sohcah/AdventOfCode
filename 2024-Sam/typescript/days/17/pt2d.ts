import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(": ")[1]);
const instructions = input[3].split(",").map(Number); //.slice(0, -1);

// const a = [];

// let
let ans = Infinity;

function* recurse(ASoFar: number, index: number): Generator<number> {
  // if (index === -1) {
  //   // let A = ASoFar;
  //   // let i = 0;
  //   // do {
  //   //   A = Math.floor(A / 2 ** 3); // adv 3
  //   //   i++;
  //   //   // console.log(index, A, A % 8 ^ 2 ^ 7 ^ Math.floor(A / 2 ** (A % 8 ^ 2)) % 8, instructions[index++])
  //   //   // if (out()) continue registerALoop; // out 5
  //   // } while (A !== 0); // jnz 0
  //   // yield ASoFar;
  //   // console.log("RECURSED", ASoFar, i);
  //   yield ASoFar;
  //   return;
  //   // if (index === -1) return;
  //   // return 0;
  // }
  for (let A = ASoFar; A < ASoFar + 8; A++) {
    if ((A % 8 ^ 2 ^ 7 ^ Math.floor(A / 2 ** (A % 8 ^ 2)) % 8) === instructions[index]) {
      if (index === 0) {
        // if (A === 0) {
        yield A;
        // }
      } else {
        yield* recurse(A * 8, index - 1);
      }
    }
  }
}

// ans = 0;
// outer: for (let i = instructions.length - 1; i >= 0; i--) {
//   for (let A = 0; A < 8; A++) {
//     if ((A % 8 ^ 2 ^ 7 ^ Math.floor((ans + A) / 2 ** (A % 8 ^ 2)) % 8) === instructions[i]) {
//       // a.push(A);
//       console.log("A", A);
//       console.log(ans);
//       ans += A;
//       ans *= 8;
//       continue outer;
//     }
//   }
//   console.log("AAA", i);
//   process.exit(1);
// }

for (let A = 0; A < 1; A += 8) {
  for (const opt of recurse(A, instructions.length - 1)) {
    // console.log(ans);
    // ans = opt;
    ans = Math.min(ans, opt);
    // let A = opt;
    // let index = 0;
    // do {
    //   A = Math.floor(A / 2 ** 3); // adv 3
    //   // if (index === 15) A = 0;
    //   if (index === 15 && A === 0 && (A % 8 ^ 2 ^ 7 ^ Math.floor(A / 2 ** (A % 8 ^ 2)) % 8) === 0) console.log(opt, index, A, A % 8 ^ 2 ^ 7 ^ Math.floor(A / 2 ** (A % 8 ^ 2)) % 8, instructions[index])
    //   index++;
    //   // if (out()) continue registerALoop; // out 5
    // } while (A !== 0); // jnz 0
    // {
    //   let A = ans;
    //   let index = 0;
    //   do {
    //     A = Math.floor(A / 2 ** 3); // adv 3
    //     index++;
    //     // console.log(index, A, A % 8 ^ 2 ^ 7 ^ Math.floor(A / 2 ** (A % 8 ^ 2)) % 8, instructions[index++])
    //     // if (out()) continue registerALoop; // out 5
    //   } while (A !== 0); // jnz 0
    //   console.log("INDEX", index);
    // }
  }
  // if (a) {
  //   ans = a;
  //   break;
  // }
  // {
  //   let A = ans;
  //   let index = 0;
  //   do {
  //     A = Math.floor(A / 2 ** 3); // adv 3
  //     index++;
  //     // console.log(index, A, A % 8 ^ 2 ^ 7 ^ Math.floor(A / 2 ** (A % 8 ^ 2)) % 8, instructions[index++])
  //     // if (out()) continue registerALoop; // out 5
  //   } while (A !== 0); // jnz 0
  //   console.log("INDEX", index);
  // }
}

// console.log(a);
//
// let ans = 0;
// for (const A of a.toReversed()) {
//   ans += A;
//   ans *= 8;
// }

if (ans !== Infinity) {
  let A = ans;
  let index = 0;
  do {
    A = Math.floor(A / 2 ** 3); // adv 3
    console.log(
      index,
      A,
      A % 8 ^ 2 ^ 7 ^ Math.floor(A / 2 ** (A % 8 ^ 2)) % 8,
      instructions[index++]
    );
    // if (out()) continue registerALoop; // out 5
  } while (A !== 0); // jnz 0
}

// let ans = 0;

// let ans = 0;
// let max = 0;
// registerALoop: for (let registerAValue = 8 ** 15; registerAValue < 8 ** 15 + 1_000_000_000; registerAValue++) {
//   let A = registerAValue;
//   const B = 0;
//   const C = 0;
//   let outIndex = 0;
//
//   if (registerAValue % 10_000_000 === 0) console.log(registerAValue);
//
//   const out = (num: number) => {
//     if (registerAValue === 527) console.log(num, instructions[outIndex]);
//     if (num !== instructions[outIndex]) return true;
//     outIndex++;
//     if (outIndex >= max) {
//       max = outIndex;
//       console.log(registerAValue, "MAX", max, "OF", instructions.length);
//     }
//     return false;
//   };
//
//   // let count = 0;
//   // do {
//   //   A = Math.floor(A / 2 ** 3); // adv 3
//   //   count++;
//   // } while (A !== 0);
//   //
//   // // console.log(count);
//   //
//   // if (count !== instructions.length) continue;
//
//   // console.log("past counter");
//
//   do {
//     A = Math.floor(A / 2 ** 3); // adv 3
//     if (out(A % 8 ^ 2 ^ 7 ^ Math.floor(A / 2 ** (A % 8 ^ 2)) % 8)) continue registerALoop; // out 5
//   } while (A !== 0); // jnz 0
//
//   if (outIndex === instructions.length) {
//     ans = registerAValue;
//     break;
//   }
// }

output(ans).forTest(117440);
