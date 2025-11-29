import { output, loadTrimmed, LinkedList, Node } from "aocutils";

const input = loadTrimmed().split(" ").map(Number);

const digits = (n: number) => Math.floor(Math.log10(n) + 1);

const list = new LinkedList(input.map((i) => ({ number: i })));
for (let i = 0; i < 25; i++) {
  for (let node = list.head; node; node = node.next) {
    if (node.value.number === 0) {
      node.value.number = 1;
    } else {
      const d = digits(node.value.number);
      if (d % 2 === 0) {
        new Node({
          number: node.value.number % 10 ** (d / 2),
        }).insertAfter(node);
        node.value.number = Math.floor(node.value.number / 10 ** (d / 2));
        node = node.next;
      } else {
        node.value.number = node.value.number * 2024;
      }
    }
  }
}

let count = 0;
for (let node = list.head; node; node = node.next) {
  count++;
}

output(count).forTest(55312).forActual(198089);
