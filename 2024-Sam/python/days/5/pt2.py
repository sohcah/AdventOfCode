from aocutils import input, output
from functools import cmp_to_key

lines = input().strip().split("\n\n")

rules = map(lambda i: list(map(lambda x: int(x), i.split("|"))), lines[0].split("\n"))
updates = map(lambda i: list(map(lambda x: int(x), i.split(","))), lines[1].split("\n"))

orders = {}
for rule in rules:
    orders[rule[0] * 1000 + rule[1]] = -1
    orders[rule[1] * 1000 + rule[0]] = 1

sum = 0
for update in updates:
    sorted_val = list(sorted(update, key=cmp_to_key(lambda a, b: orders[a * 1000 + b] or 0)))
    if sorted_val != update:
        sum += sorted_val[int((len(sorted_val) - 1) / 2)]

output(sum, for_test=143, for_actual=6085)
