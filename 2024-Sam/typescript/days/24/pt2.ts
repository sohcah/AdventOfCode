import { output, loadTrimmed } from "aocutils";
import { writeFileSync } from "fs";
// import { writeFileSync } from "fs";

const input = loadTrimmed().split("\n\n");
const initialValues = new Map<string, boolean>(
  input[0]
    .split("\n")
    .map((i) => i.split(": "))
    .map((i) => [i[0], Number(i[1]) === 1])
);

const swaps: Record<string, string> = {
  qnw: "z15",
  z15: "qnw",
  ncd: "nfj",
  nfj: "ncd",
  vkg: "z37",
  z37: "vkg",
  cqr: "z20",
  z20: "cqr",
};
console.log(Object.keys(swaps).sort().join(','))
process.exit(2);
let resolvers = input[1]
  .split("\n")
  .map((i) => i.split(" "))
  .map((i) => ({
    output: swaps[i[4]] ?? i[4],
    i1: i[0],
    i2: i[2],
    operation: i[1],
    expectedOperation: "",
    done: false,
  }));
let resolverMap = new Map(resolvers.map((i) => [i.output, i]));
const originalResolverMap = new Map(resolverMap);

function resolve(): boolean {
  resolvers.forEach((i) => (i.done = false));
  while (resolvers.some((i) => !i.done)) {
    let anyChange = false;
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
      anyChange = true;
    }
    if (!anyChange) return false;
  }
  return true;
}

function getBits(letter: string) {
  const bits: string[] = [];
  for (const [key, value] of values) {
    if (key.startsWith(letter)) {
      const n = Number(key.slice(1).replace(/^0+/g, ""));
      bits[n] = value ? "1" : "0";
    }
  }
  return parseInt(bits.toReversed().join(""), 2);
}

const dependencies: string[] = [];

function getRawActualExpected() {
  const x = getBits("x");
  const y = getBits("y");
  const z = getBits("z");

  const expected = process.env.AOCTEST ? x & y : x + y;
  return [z, expected];
}

function isExpected() {
  const [actual, expected] = getRawActualExpected();
  return actual === expected;
}

// function getActualExpected() {
//   const [z, expected] = getRawActualExpected();
//
//   let expectedBits = expected.toString(2);
//   let actualBits = z.toString(2);
//   if (expectedBits.length > actualBits.length) {
//     actualBits = actualBits.padStart(expectedBits.length, "0");
//   } else {
//     expectedBits = expectedBits.padStart(actualBits.length, "0");
//   }
//   return [actualBits, expectedBits];
// }

// function expandDependencies() {
//   resolve();
//
//   const [actualBits, expectedBits] = getActualExpected();
//
//   console.log(expectedBits);
//   console.log(actualBits);
//
//   for (let bit = 0; bit < expectedBits.length; bit++) {
//     if (expectedBits[bit] !== actualBits[bit]) {
//       const z = `z${(expectedBits.length - bit - 1).toString().padStart(2, "0")}`;
//       if (!dependencies.includes(z)) dependencies.push(z);
//     }
//   }
// }

// let values = new Map(initialValues);
// expandDependencies();
// values = new Map([...initialValues.entries()].map((i) => [i[0], false]));
// expandDependencies();
// values = new Map([...initialValues.entries()].map((i) => [i[0], true]));
// expandDependencies();
// values = new Map([...initialValues.entries()].map((i, n) => [i[0], n % 2 === 0]));
// expandDependencies();
// values = new Map([...initialValues.entries()].map((i, n) => [i[0], n % 2 === 1]));
// expandDependencies();

// function resolveEquation(node: string) {
//   const resolver = resolverMap.get(node);
//   if (!resolver) return `"${node}"`;
//   return `[${resolveEquation(resolver.i1)}, "${resolver.operation}", ${resolveEquation(resolver.i2)}]`;
// }
//
// for (const dependency of dependencies) {
//   console.log(`${dependency} = ${resolveEquation(dependency)}`);
// }

// for (let i = 0; i < dependencies.length; i++) {
//   const result = resolvers.find((r) => r.output === dependencies[i]);
//   // console.log(dependencies[i], result);
//   if (!result) continue;
//   if (!initialValues.has(result.i1) && !dependencies.includes(result.i1)) {
//     dependencies.push(result.i1);
//   }
//   if (!initialValues.has(result.i2) && !dependencies.includes(result.i2)) {
//     dependencies.push(result.i2);
//   }
// }

function find(depth: number, start: number): [string, string][] | null {
  for (let a = start; a < dependencies.length; a++) {
    for (let b = a + 1; b < dependencies.length; b++) {
      if (depth > 1) console.log(depth, dependencies[a], dependencies[b]);
      [dResolvers[a].output, dResolvers[b].output] = [dResolvers[b].output, dResolvers[a].output];
      values = new Map(initialValues);
      if (resolve()) {
        // console.log("resolved", a, b);
        // console.log("isExpected", )
        // const ra = getRawActualExpected();
        // console.log(ra[0].toString(2));
        // console.log(ra[1].toString(2));
        if (depth === 0) {
          dResolvers[a];
          l: if (isExpected()) {
            values = new Map([...initialValues.entries()].map((i, n) => [i[0], n % 2 === 0]));
            resolve();
            if (!isExpected()) break l;
            console.log("isExpected x2", dependencies[a], dependencies[b]);
            values = new Map([...initialValues.entries()].map((i) => [i[0], true]));
            resolve();
            if (!isExpected()) break l;
            console.log("isExpected x3!!!", dependencies[a], dependencies[b]);
            values = new Map([...initialValues.entries()].map((i) => [i[0], false]));
            resolve();
            if (!isExpected()) break l;
            values = new Map([...initialValues.entries()].map((i, n) => [i[0], n % 2 === 1]));
            resolve();
            if (!isExpected()) break l;

            [dResolvers[a].output, dResolvers[b].output] = [
              dResolvers[b].output,
              dResolvers[a].output,
            ];
            console.log("Found", a, b);
            return [[dResolvers[a].output, dResolvers[b].output]];
          }
        } else {
          const result = find(depth - 1, a + 1);
          if (result !== null) {
            [dResolvers[a].output, dResolvers[b].output] = [
              dResolvers[b].output,
              dResolvers[a].output,
            ];
            return [[dResolvers[a].output, dResolvers[b].output], ...result];
          }
        }
      }
      [dResolvers[a].output, dResolvers[b].output] = [dResolvers[b].output, dResolvers[a].output];
    }
  }
  return null;
}

function withInput(node: string) {
  return resolvers.filter((i) => i.i1 === node || i.i2 === node);
}

const maxX = Number(
  initialValues
    .keysArray()
    .filter((i) => i.startsWith("x"))
    .toSorted()
    .at(-1)!
    .slice(1)
);
const maxZ = Number(
  resolvers
    .map((i) => i.output)
    .filter((i) => i.startsWith("z"))
    .toSorted()
    .at(-1)!
    .slice(1)
);
// console.log(maxX, maxZ);

// const remainder = withInput("x01").find((i) => !i.output.startsWith("z"));
// console.log(remainder);
// for (let i = 0; i < maxX; i++) {
//   const x = withInput(`x${i.toString().padStart(2, "0")}`);
//   const y = withInput(`y${i.toString().padStart(2, "0")}`);
//   console.log(i, x.map(i => i.output));
//   if (x.map((i) => i.output).join(",") !== y.map((i) => i.output).join(",")) {
//     console.log("Wrong", x, y);
//   }
//   if (x.length !== 2) {
//     console.log("Wrong length");
//   }
//   if (x.filter((i) => i.output.startsWith("z")).length !== 1) {
//     console.log("Wrong length");
//   }
//   const remainder = x.find((i) => i.output[0] !== "z");
//   console.log(i, remainder.output);
// }
// console.log(withInput("svq"));
// console.log(withInput("qfj"));
// console.log(withInput("rvb"));

const renames: [string, string][] = [];

const originalNames = new Map<string, string>(resolverMap.keysArray().map((i) => [i, i]));

function rename(before: string, after: string) {
  // console.log("r", before, after);
  originalNames.set(after, originalNames.get(before)!);
  renames.push([before, after]);
  if (before === after) return;
  if (resolverMap.has(after)) {
    throw new Error(`Renaming ${before} to existing ${after}`);
  }
  const resolver = resolverMap.get(before)!;
  resolver.output = after;
  resolverMap.set(after, resolver);
  // resolverMap.delete(before);
  byInput.set(after, byInput.get(before)!);
  // byInput.delete(before);
  for (const r of resolvers) {
    if (r.i1 === before) r.i1 = after;
    if (r.i2 === before) r.i2 = after;
  }
}
// for (let i = 2; i < maxZ; i++) {
//   console.log(i);
//   const k = i.toString().padStart(2, "0");
//   const km1 = (i - 1).toString().padStart(2, "0");
//   const z = resolverMap.get(`z${k}`);
//   console.log(z);
//   if (!z) throw new Error("aaa");
//   const i1 = resolverMap.get(z.i1)!;
//   const i2 = resolverMap.get(z.i2)!;
//   let l = null;
//   let c = null;
//   if (i1?.i1 === `x${k}` || i1?.i2 === `x${k}`) {
//     l = i1;
//     if (i2) c = i2;
//   }
//   if (i2?.i1 === `x${k}` || i2?.i2 === `x${k}`) {
//     l = i2;
//     if (i1) c = i1;
//   }
//   if (l) {
//     rename(l.output, `L_${k}`);
//   }
//   if (c) {
//     rename(c.output, `C_${km1}`);
//     const ci1 = resolverMap.get(c.i1)!;
//     const ci2 = resolverMap.get(c.i2)!;
//     let n = null;
//     let m = null;
//     // console.log("Carry", c, ci1, ci2);
//     if (ci1?.i1 === `x${km1}` || ci1?.i2 === `x${km1}`) {
//       n = ci1;
//       if (ci2) m = ci2;
//     }
//     if (ci2?.i1 === `x${km1}` || ci2?.i2 === `x${km1}`) {
//       n = ci2;
//       if (ci1) m = ci1;
//     }
//     // console.log("Carry", n, m);
//     if (n) {
//       rename(n.output, `N_${km1}`);
//     }
//     if (m) {
//       // console.log(m.output);
//       rename(m.output, `M_${km1}`);
//     }
//     // console.log(ci1, ci2);
//   }
// }
//
// rename(withInput("x00").find(i => i.operation === "AND")!.operation, "C_00");
// rename(withInput("x01").find(i => i.operation === "XOR")!.operation, "L_01");

type Resolver = (typeof resolvers)[number];
const byInput = new Map<string, Resolver[]>();
for (const resolver of resolvers) {
  if (!byInput.has(resolver.i1)) byInput.set(resolver.i1, []);
  byInput.get(resolver.i1)!.push(resolver);
  if (!byInput.has(resolver.i2)) byInput.set(resolver.i2, []);
  byInput.get(resolver.i2)!.push(resolver);
}

const wrong = new Set<string>();

for (let i = 0; i <= maxX && i < 300; i++) {
  const k = i.toString().padStart(2, "0");

  const inputs = byInput.get(`x${k}`);
  if (!inputs) throw new Error(`No inputs for ${k}`);
  // console.log(k);
  // console.log(inputs);

  const n = inputs.find((i) => i.operation === "AND");
  if (!n) throw new Error(`No n for ${k}`);
  rename(n.output, `N_${k}`);
  n.expectedOperation = "AND";
  if (i > 0) {
    const l = inputs.find((i) => i.operation === "XOR");
    if (!l) throw new Error(`No l for ${k}`);
    rename(l.output, `L_${k}`);
    l.expectedOperation = "XOR";

    const nInputs = byInput.get(`N_${k}`)!;
    if (nInputs?.length === 1) {
      const c = nInputs[0];
      rename(c.output, `C_${k}`);
      c.expectedOperation = "OR";
      if (c.i1 === `N_${k}`) {
        resolverMap.get(c.i2)!.expectedOperation = "AND";
        rename(c.i2, `M_${k}`);
      } else {
        resolverMap.get(c.i1)!.expectedOperation = "AND";
        rename(c.i1, `M_${k}`);
      }
    } else {
      console.log(`WRONG N - ${originalNames.get(`N_${k}`)}`);
      wrong.add(originalNames.get(`N_${k}`)!);
    }
  }
}

for (let i = 1; i < maxZ && i < 300; i++) {
  const k = i.toString().padStart(2, "0");

  const resolver = originalResolverMap.get(`z${k}`);
  if (!resolver) throw new Error(`No resolver for ${k}`);
  resolver.expectedOperation = "XOR";
  if (resolver.output !== `z${k}`) {
    console.log(`WRONG z - z${k}, ${resolver.output}`);
  }
  // console.log(k);
  // console.log(resolver);
  if (resolver.i1 !== `L_${k}` && resolver.i2 !== `L_${k}`) {
    console.log(
      `WRONG L - z${k}`,
      originalNames.get(resolver.i1) ?? resolver.i1,
      originalNames.get(resolver.i2) ?? resolver.i2
    );
  }
}

// console.log(renames);

// console.log(resolverMap.get("z02"));
// console.log(resolverMap.get("hvf"));

const isError = (resolver: Resolver) => {
  const orig = originalNames.get(resolver.output)!;
  if (wrong.has(orig)) return true;
  if (resolver.expectedOperation !== resolver.operation) return true;
  const inputs = [resolver.i1, resolver.i2].sort().join(",");
  const k = resolver.operation.slice(-2);
  if (resolver.operation.startsWith("N_") && inputs !== `x${k},y${k}`) return true;
  if (
    resolver.operation.startsWith("z") &&
    inputs !== `c${(Number(k) - 1).toString().padStart(2, "0")},N_${k}`
  )
    return true;
  if (resolver.operation.startsWith("C_") && inputs !== `M_${k},N_${k}`) return true;
  if (resolver.operation.startsWith("L_") && inputs !== `x${k},y${k}`) return true;
  if (
    resolver.operation.startsWith("M_") &&
    inputs !== `c${(Number(k) - 1).toString().padStart(2, "0")},L_${k}`
  )
    return true;
  // if (orig.startsWith("z")) {
  //   return resolver.output !== orig;
  // }
  // return resolver.output === orig;
  return false;
  // if (resolver.output === orig && !resolver.output.startsWith(""))
};

const graph =
  "digraph finite_state_machine {" +
  resolvers
    .map((i) => `${i.i1} -> ${i.output}\n${i.i2} -> ${i.output}`)
    .join("\n")
    .split("\n")
    .sort()
    .join("\n") +
  "\n" +
  resolvers
    .map(
      (i) =>
        `${i.output} [label="${i.output}\\n${originalNames.get(i.output) ?? i.output}\\n${
          i.operation
        }"${isError(i) ? ' style="filled" color="red"' : ""}]`
    )
    .join("\n") +
  "}";

const wrongs = resolvers.filter(isError);
console.log(wrongs.map((i) => originalNames.get(i.output)));
dependencies.push(
  ...new Set([
    "qnw", "z15",
    // "trt", "z37", "hbp", "ndd",
    // "dnn", "vkg",
    // "msn", "mrm",
    ...wrongs
      .flatMap((i) => {
        return [originalNames.get(i.output)!, originalNames.get(i.i1)!, originalNames.get(i.i2)!];
      })
      .filter((i) => i),
  ])
);

resolvers = input[1]
  .split("\n")
  .map((i) => i.split(" "))
  .map((i) => ({
    output: i[4],
    i1: i[0],
    i2: i[2],
    operation: i[1],
    expectedOperation: "",
    done: false,
  }));
resolverMap = new Map(resolvers.map((i) => [i.output, i]));

const dResolvers = resolvers.filter((i) => dependencies.includes(originalNames.get(i.output)!));

console.log(dependencies.length, dResolvers.length);

let values = new Map(initialValues);
console.log(find(0, 0));
console.log(dependencies, dependencies.length);

writeFileSync("graph.dot", graph);
process.exit(1);

// WRONG ANSWER: cqr,fkg,hbp,hrn,ndd,qnw,z15,z20
// WRONG ANSWER: cqr,fkg,hbp,ndd,nfj,qnw,z15,z20

output(0).forTest("0011111101000");
