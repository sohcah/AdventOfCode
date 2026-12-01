import { output, loadLines, p, Parser } from "aocutils";
import child_process from "node:child_process";
import { promisify } from "node:util";

const input = load(
  p`[${p(/[.#]/).list("")("lights")}] ${p`(${p.num.list(",")})`.list(" ")("buttons")} {${p.num.list(
    ","
  )("joltage")}}`.list("\n")
) as {
  lights: ("." | "#")[];
  buttons: number[][];
  joltage: number[];
}[];

let sum = 0;

const abc = "abcdefghijklmnopqrstuvwxyz";

const smtInput = [];
let lineNumber = 0;
const ls = [];
for (const line of input) {
  lineNumber++;
  let l = "";
  for (let i = 0; i < line.buttons.length; i++) {
    if (!l) {
      l = abc[i] + lineNumber;
    } else {
      l = `(+ ${abc[i]}${lineNumber} ${l})`;
    }
    smtInput.push(`(declare-fun ${abc[i]}${lineNumber} () Int)`);
    smtInput.push(`(assert (>= ${abc[i]}${lineNumber} 0.0))`);
  }
  for (let i = 0; i < line.joltage.length; i++) {
    const buttons = [
      ...line.buttons
        .entries()
        .filter((j) => j[1].includes(i))
        .map((i) => abc[i[0]] + lineNumber),
    ];
    let l = buttons[0];
    for (const button of buttons.slice(1)) {
      l = `(+ ${button} ${l})`;
    }
    smtInput.push(`(assert (= ${l} ${line.joltage[i]}))`);
  }

  ls.push(l);
}

smtInput.push(`(minimize ${ls.reduce((a,b) => `(+ ${a} ${b})`)})`);
smtInput.push(`(check-sat)`);
smtInput.push(`(eval ${ls.reduce((a,b) => `(+ ${a} ${b})`)})`);


const result = child_process.execSync("z3 -smt2 -in", {
  input: smtInput.join("\n"),
  stdio: ["pipe", "pipe", "inherit"],
});
const ans = Number(result.toString("utf8").match(/\d+/))

output(ans).forTest(33).forActual(16463);

//answer is not 16895
