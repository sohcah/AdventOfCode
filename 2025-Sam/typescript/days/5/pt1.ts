import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed().split("\n\n");
const ranges = input[0].lns.map(i => i.split("-").num);
const ingredients = input[1].numLns;


let sumFresh = 0;

for (const ing of ingredients) {
  if (ranges.some(r => r[0] <= ing && r[1] >= ing)) {
    sumFresh++;
  }
}

output(sumFresh).forTest(3).forActual(874);
