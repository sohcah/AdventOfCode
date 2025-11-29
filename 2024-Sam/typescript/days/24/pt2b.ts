import { output, loadTrimmed } from "aocutils";
import { ok } from "node:assert";
import { writeFileSync } from "fs";

const input = loadTrimmed().split("\n\n");

function assertWithSwaps(swaps: [string, string][]) {
  const wrong: string[] = [];
  const swapsMap = new Map<string, string>();
  for (const [a, b] of swaps) {
    swapsMap.set(a, b);
    swapsMap.set(b, a);
  }
  const resolvers = new Map(
    input[1]
      .split("\n")
      .map((i) => i.split(" "))
      .map<Resolver>((i) => ({
        output: swapsMap.get(i[4]) ?? i[4],
        i1: [i[0], i[2]].sort()[0],
        i2: [i[0], i[2]].sort()[1],
        i1Node: null,
        i2Node: null,
        operation: i[1] as Resolver["operation"],
        level: null,
        tags: [],
      }))
      .map((i) => [i.output, i])
  );
  type Resolver = {
    output: string;
    i1: string;
    i2: string;
    i1Node: Resolver | null;
    i2Node: Resolver | null;
    operation: "AND" | "OR" | "XOR";
    level: number | null;
    tags: string[];
  };
  const byInput = new Map<string, Resolver[]>();
  for (const resolver of resolvers
    .valuesArray()
    .sortByAsc((i) => ["AND", "OR", "XOR"].indexOf(i.operation))) {
    if (!byInput.has(resolver.i1)) byInput.set(resolver.i1, []);
    byInput.get(resolver.i1)!.push(resolver);
    if (!byInput.has(resolver.i2)) byInput.set(resolver.i2, []);
    byInput.get(resolver.i2)!.push(resolver);
    resolver.i1Node = resolvers.get(resolver.i1) ?? null;
    resolver.i2Node = resolvers.get(resolver.i2) ?? null;
  }

  for (const resolver of resolvers.values()) {
    /*
    l01 = (x01 XOR y01)
    m01 = (c00 AND l01)
    n01 = (x01 AND y01)
    z01 = (c00 XOR l01) // SUM
    c01 = (m01 or n01) // CARRY
     */
    if (resolver.i1.startsWith("x") && resolver.i2.startsWith("y")) {
      resolver.level = Number(resolver.i1.slice(1));
      if (resolver.operation === "XOR") {
        resolver.tags.push("L");
        continue;
      }
      if (resolver.operation === "AND") {
        resolver.tags.push("N");
        continue;
      }
      throw new Error(`Unexpected operation ${resolver.operation} with X, Y input.`);
    }
    if (!resolver.i1Node || !resolver.i2Node) {
      throw new Error(
        `Unexpected lack of input node for ${resolver.output} - Expected ${resolver.i1} and ${resolver.i2}`
      );
    }
  }
  for (const resolver of resolvers.values()) {
    if (!resolver.i1Node || !resolver.i2Node) continue;
    if (resolver.tags.length) continue;
    if (resolver.operation === "OR") {
      // Carry node
      if (resolver.i1Node.operation !== "AND") {
        // console.info(
        //   `Unexpected input for Carry node ${resolver.output} - ${resolver.i1Node.operation} on ${resolver.i1}`
        // );
        wrong.push(resolver.i1);
      }
      if (resolver.i2Node.operation !== "AND") {
        // console.info(
        //   `Unexpected input for Carry node ${resolver.output} - ${resolver.i2Node.operation} on ${resolver.i2}`
        // );
        wrong.push(resolver.i2);
      }
      resolver.level ??= resolver.i1Node.level;
      resolver.level ??= resolver.i2Node.level;
      resolver.tags.push("C");
    }

    if (resolver.operation === "AND") {
      // M node
      // m01 = (c00 AND l01)
      if (
        resolver.i1Node.operation !== "OR" &&
        resolver.i1Node.operation !== "XOR" &&
        (resolver.i1Node.operation !== "AND" || resolver.i1Node.level !== 0)
      ) {
        // console.info(
        //   `Unexpected input for M node ${resolver.output} - ${resolver.i1Node.operation} on ${resolver.i1}`
        // );
        wrong.push(resolver.i1);
      }
      if (
        resolver.i2Node.operation !== "OR" &&
        resolver.i2Node.operation !== "XOR" &&
        (resolver.i2Node.operation !== "AND" || resolver.i2Node.level !== 0)
      ) {
        // console.info(
        //   `Unexpected input for M node ${resolver.output} - ${resolver.i2Node.operation} on ${resolver.i2}`
        // );
        wrong.push(resolver.i2);
      }
      if (resolver.i2Node.tags[0] === resolver.i1Node.tags[0]) {
        wrong.push(resolver.i1);
        wrong.push(resolver.i2);
      }
      resolver.level = Math.max(resolver.i1Node.level ?? 0, resolver.i2Node.level ?? 0) || null;
      resolver.tags.push("M");
    }

    if (resolver.operation === "XOR") {
      // Z node
      // z01 = (c00 XOR l01)
      if (
        resolver.i1Node.operation !== "OR" &&
        resolver.i1Node.operation !== "XOR" &&
        (resolver.i1Node.operation !== "AND" || resolver.i1Node.level !== 0)
      ) {
        // console.info(
        //   `Unexpected input for Z node ${resolver.output} - ${resolver.i1Node.operation} on ${resolver.i1}`
        // );
        wrong.push(resolver.i1);
      }
      if (
        resolver.i2Node.operation !== "OR" &&
        resolver.i2Node.operation !== "XOR" &&
        (resolver.i2Node.operation !== "AND" || resolver.i2Node.level !== 0)
      ) {
        // console.info(
        //   `Unexpected input for Z node ${resolver.output} - ${resolver.i2Node.operation} on ${resolver.i2}`
        // );
        wrong.push(resolver.i2);
      }
      if (resolver.i1Node.operation === resolver.i2Node.operation) {
        wrong.push(resolver.i1);
        wrong.push(resolver.i2);
      }
      if (resolver.i2Node.tags[0] === resolver.i1Node.tags[0]) {
        wrong.push(resolver.i1);
        wrong.push(resolver.i2);
      }
      resolver.level = Math.max(resolver.i1Node.level ?? 0, resolver.i2Node.level ?? 0) || null;
      resolver.tags.push("Z");
    }
  }

  for (const resolver of resolvers.values()) {
    if (
      resolver.output[0] === "z" &&
      resolver.tags.some((i) => i !== "Z") &&
      resolver.level !== 0 &&
      resolver.output !== "z45"
    ) {
      wrong.push(resolver.output);
    }
  }

  return [[...new Set(wrong)], resolvers] as const;
}

let [wrong] = assertWithSwaps([]);
const pairs: [string, string][] = [];
outer: for (let i = 0; i < 10; i++) {
  for (let a = 0; a < wrong.length; a++) {
    for (let b = a + 1; b < wrong.length; b++) {
      try {
        const [newWrong] = assertWithSwaps([...pairs, [wrong[a], wrong[b]]]);
        if (newWrong.length <= wrong.length - 2) {
          if (newWrong.some((i) => !wrong.includes(i))) continue;
          if (newWrong.includes(wrong[a]) || newWrong.includes(wrong[b])) continue;
          pairs.push([wrong[a], wrong[b]]);
          wrong = newWrong;
          continue outer;
        }
      } catch {
        // empty
      }
    }
  }
}

// let graphs = "digraph main {\n";
//
// for (let n = 0; n <= pairs.length; n++) {
//   const [wrong, resolvers] = assertWithSwaps(pairs.slice(0, n));
//   const inputNodes = new Set<string>();
//   const getId = (node: string) => {
//     const r = resolvers.get(node);
//     if (!r) {
//       inputNodes.add(node);
//       return `n${n}_${node.toUpperCase()}`;
//     }
//     return `n${n}_${r.tags.join(",")}${r.level?.toString().padStart(2, "0")}`;
//   };
//
//   graphs +=
//     resolvers
//       .valuesArray()
//       .map((i) => `${getId(i.i1)} -> ${getId(i.output)}\n${getId(i.i2)} -> ${getId(i.output)}`)
//       .join("\n")
//       .split("\n")
//       .sort()
//       .join("\n") +
//     `\nsubgraph n${n} {\n` +
//     resolvers
//       .valuesArray()
//       .map(
//         (i) =>
//           `${getId(i.output)} [label="${i.output}\\n${i.tags.join(",")}-${i.level}\\n${
//             i.operation
//           }"${
//             wrong.length === 0
//               ? ' style="filled" color="green"'
//               : wrong.includes(i.output)
//                 ? ' style="filled" color="red"'
//                 : ""
//           }]`
//       )
//       .sort()
//       .join("\n") +
//     "\n" +
//     inputNodes.array
//       .map(
//         (node) =>
//           `n${n}_${node.toUpperCase()} [label="${node}\\n${node[0].toUpperCase()}-${node.slice(1)}\\ninp"${wrong.length === 0 ? ' style="filled" color="green"' : ""}]`
//       )
//       .sort()
//       .join("\n") +
//     "}\n";
// }
// graphs += "}\n";
//
// writeFileSync("graph.dot", graphs);

ok(wrong.length === 0, "Must be no wrong items left.");
ok(pairs.length === 4, "Must be 4 pairs of items.");

output(pairs.flat().sort().join(",")).forActual("cqr,ncd,nfj,qnw,vkg,z15,z20,z37");
