import { output, loadLines, loadTrimmed, LinkedList, Node } from "aocutils";

const input = loadTrimmed().split(" ").map(Number);
console.log(input);

function log(head: Node<{ number: number }>) {
  let str = "";
  for (let node = head; node; node = node.next) {
    str += `${node.value.number} `;
  }
  console.log(str);
}

const digits = (n: number) => Math.floor(Math.log10(n) + 1);

const list = new LinkedList(input.map((i) => ({ number: i })));
// log(list.head);
for (let i = 0; i < 25; i++) {
  for (let node = list.head; node; node = node.next) {
    /*
    If the stone is engraved with the number 0, it is replaced by a stone engraved with the number 1.
If the stone is engraved with a number that has an even number of digits, it is replaced by two stones. The left half of the digits are engraved on the new left stone, and the right half of the digits are engraved on the new right stone. (The new numbers don't keep extra leading zeroes: 1000 would become stones 10 and 0.)
If none of the other rules apply, the stone is replaced by a new stone; the old stone's number multiplied by 2024 is engraved on the new stone.
     */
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
  // log(list.head);
}

let count = 0;
for (let node = list.head; node; node = node.next) {
  count++;
}

output(count).forTest(55312).forActual(198089);
