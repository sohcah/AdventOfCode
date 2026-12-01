import { output, loadInput } from "aocutils";

const input = loadInput().split("\n\n");
const presents = input.slice(0, -1).map(i => i.split("\n").slice(1));
const trees = input.at(-1)!.trim().split("\n").map(i => {
  const a = i.split(" ");
  const [w, h] = a[0].split(/[x:]/);
  return { width: Number(w), height: Number(h), presents: a.slice(1).map(Number) };
});
console.log(presents);
console.log(trees);

let sum = 0;
for (const tree of trees) {
  const presentTotal = tree.presents.reduce((a,b) => a + b);
  let grid = 0n;
  console.info(presentTotal);
  if (Math.floor(tree.width / 3) * Math.floor(tree.height / 3) < presentTotal) {
    console.info(tree.width, tree.height, presentTotal);
    continue;
  }
  sum++;
}

output(sum).forTest(1).forActual(414);
