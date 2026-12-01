import { output, loadLines, p, Parser } from "aocutils";
import child_process from "node:child_process";

const input = load(
  p`[${p(/[.#]/).list("")("lights")}] ${p`(${p.num.list(",")})`.list(" ")("buttons")} {${p.num.list(
    ","
  )("joltage")}}`.list("\n")
) as {
  lights: ("." | "#")[];
  buttons: number[][];
  joltage: number[];
}[];
// console.log(input);

let sum = 0;

const abc = "abcdefghijklmnopqrstuvwxyz";

for (const line of input) {
  const smtInput = [];
  let l = "";
  for (let i = 0; i < line.buttons.length; i++) {
    if (!l) {
      l = abc[i];
    } else {
      l = `(+ ${abc[i]} ${l})`;
    }
    smtInput.push(`(declare-fun ${abc[i]} () Int)`);
    smtInput.push(`(assert (>= ${abc[i]} 0.0))`);
  }
  for (let i = 0; i < line.joltage.length; i++) {
    const buttons = [
      ...line.buttons
        .entries()
        .filter((j) => j[1].includes(i))
        .map((i) => abc[i[0]]),
    ];
    let l = buttons[0];
    for (const button of buttons.slice(1)) {
      l = `(+ ${button} ${l})`;
    }
    smtInput.push(`(assert (= ${l} ${line.joltage[i]}))`);
  }

  // let min = Infinity;
  // for (let i = 0; i < 100; i++) {
  //   const actualInput = [...smtInput];
  //   if (min !== Infinity) {
  //     actualInput.push(`(assert (< ${l} ${min}))`);
  //   }
  // smtInput.push(`(set-option :smt.core.minimize true)`);
  // smtInput.push(`(set-option :sat.core.minimize true)`);
  smtInput.push(`(minimize ${l})`);
  smtInput.push(`(check-sat)`);
  smtInput.push(`(eval ${l})`);

  console.log(smtInput.join(" "));
  const result = child_process.execSync("z3 -smt2 -in", {
    input: smtInput.join("\n"),
    stdio: ["pipe", "pipe", "inherit"],
  });

  console.info(result.toString("utf8"));

  const min = Number(result.toString("utf8").match(/\d+/));
  //   } catch {
  //     break;
  //   }
  // }
  sum += min;
  console.info(line, min);

  // sum+= min;
}

output(sum).forTest(33).forActual(16463);

//answer is not 16895
