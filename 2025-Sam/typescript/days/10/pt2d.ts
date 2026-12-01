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

      smtInput.push(`(minimize ${l})`);
      smtInput.push(`(check-sat)`);
      smtInput.push(`(eval ${l})`);
      const process = promisify(child_process.exec)("z3 -smt2 -in", {
        // input: smtInput.join("\n"),
        // stdio: ["pipe", "pipe", "inherit"],
      });
      process.child.stdin?.write(smtInput.join("\n"));
      process.child.stdin?.end();
      const result = await process;

      const min = Number(result.stdout.match(/\d+/));
      sum += min;
    })
  );

  output(sum).forTest(33).forActual(16463);
})();

//answer is not 16895
