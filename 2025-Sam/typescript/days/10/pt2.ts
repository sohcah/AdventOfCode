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
  const expected = line.joltage.join(",");
  type Path = [number[]];
  let paths: Path[] = [[[...line.joltage]]];

  for (let i = 0; i < 100; i++) {
    console.info(paths.length);
    if (paths.some(i => i[0].every(i => i === 0))) {
      console.log("ANSWER", i);
      min = i;
      break;
    }
    // console.info(JSON.stringify(expected), paths);
    paths = paths.flatMap(path => {
      return line.buttons.flatMap((toggles, index): Path[] => {
        const newState = [...path[0]];
        for (const toggle of toggles) {
          newState[toggle]--;
          if (newState[toggle] < 0) return [];
        }
        return [[newState]];
      })
    })
    // .filter(i => i[0].every((j, n) => j <= line.joltage[n]))
    .uniqBy(i => i[0].join(","))
  }

  sum+= min;
}

output(sum).forTest(33);
