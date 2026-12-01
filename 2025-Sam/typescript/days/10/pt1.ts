import { output, loadLines, p, Parser } from "aocutils";

const input = load(p`[${p(/[.#]/).list("")("lights")}] ${p`(${p.num.list(",")})`.list(" ")("buttons")} {${p.num.list(",")("joltage")}}`.list("\n")) as {
  lights: ("."|"#")[];
  buttons: number[][];
  joltage: number[]
}[];
// console.log(input);

let sum = 0;

for (const line of input) {
  console.info(line);

  let min = Infinity;
  const expected = line.lights.join("");
  type Path = [string];
  let paths: Path[] = [[line.lights.map(() => ".").join("")]];

  for (let i = 0; i < 100; i++) {
    console.info(paths.length);
    if (paths.some(i => i[0] === expected)) {
      console.log("ANSWER", i);
      min = i;
      break;
    }
    // console.info(JSON.stringify(expected), paths);
    paths = paths.flatMap(path => {
      return line.buttons.map((toggles, index): Path => {
        const newState = [...path[0]];
        for (const toggle of toggles) {
          newState[toggle] = newState[toggle] === "#" ? "." : "#";
        }
        return [newState.join("")];
      })
    }).uniqBy(i => i[0])
  }

  sum+= min;
}

output(sum).forTest(7).forActual(438);
