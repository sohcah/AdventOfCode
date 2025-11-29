import { output, loadLines, loadTrimmed } from "aocutils";

const input = loadTrimmed().split("\n\n");
const values = new Map<string, boolean>(
  input[0]
    .split("\n")
    .map((i) => i.split(": "))
    .map((i) => [i[0], Number(i[1]) === 1])
);
const resolvers = input[1]
  .split("\n")
  .map((i) => i.split(" "))
  .map((i) => ({
    output: i[4],
    i1: i[0],
    i2: i[2],
    operation: i[1],
    done: false,
  }));
console.log(values);
console.log(resolvers);

while (resolvers.some((i) => !i.done)) {
  for (const resolver of resolvers) {
    if (resolver.done) continue;
    if (!values.has(resolver.i1)) continue;
    if (!values.has(resolver.i2)) continue;
    const i1 = values.get(resolver.i1)!;
    const i2 = values.get(resolver.i2)!;
    let value;
    switch (resolver.operation) {
      case "AND":
        value = i1 && i2;
        break;
      case "OR":
        value = i1 || i2;
        break;
      case "XOR":
        value = i1 !== i2;
        break;
      default:
        throw new Error(`Unexpected op ${resolver.operation}`);
    }
    values.set(resolver.output, value);
    resolver.done = true;
  }
}

console.log(values);

const bits: string[] = [];
for (const [key, value] of values) {
  if (key.startsWith("z")) {
    const n = Number(key.slice(1).replace(/^0+/g, ""));
    console.log(n, key, value);
    bits[n] = value ? "1" : "0";
  }
}
console.log(bits.length);

output(parseInt(bits.toReversed().join(""), 2)).forTest("0011111101000");
