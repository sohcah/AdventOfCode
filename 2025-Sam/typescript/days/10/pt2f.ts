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

(async () => {
  await Promise.all(
    input.map(async (line) => {
      const smtInput = [];
      const l = line.buttons.map((_, i) => abc[i]).reduce((a, b) => `(+ ${a} ${b})`);
      for (let i = 0; i < line.buttons.length; i++) {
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
        const l = buttons.reduce((a, b) => `(+ ${a} ${b})`);
        smtInput.push(`(assert (= ${l} ${line.joltage[i]}))`);
      }

      smtInput.push(`(minimize ${l})`);
      smtInput.push(`(check-sat)`);
      smtInput.push(`(eval ${l})`);
      const process = promisify(child_process.exec)("z3 -smt2 -in");
      process.child.stdin?.write(smtInput.join(""));
      process.child.stdin?.end();
      const result = await process;

      const min = Number(result.stdout.match(/\d+/));
      sum += min;
    })
  );

  output(sum).forTest(33).forActual(16463);
})();

//answer is not 16895
