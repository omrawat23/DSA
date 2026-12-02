// Quick tour of the JS collections used in DSA. Run: node collections.js

// Array as a stack: push/pop at the end are O(1).
const stack = [];
stack.push(1, 2, 3);
console.log("stack pop:", stack.pop()); // 3

// Array as a queue: shift() is O(n), so keep a head index for big inputs.
const queue = [1, 2, 3];
let head = 0;
console.log("queue front:", queue[head++]); // 1

// Map: a hash map whose keys keep their type.
const freq = new Map();
for (const x of [3, 1, 3, 2, 3]) freq.set(x, (freq.get(x) ?? 0) + 1);
console.log("freq:", Object.fromEntries(freq)); // { '1': 1, '2': 1, '3': 3 }

// Set: unique values with O(1) lookups.
const seen = new Set([1, 2, 2, 3]);
console.log("set size:", seen.size, "has 2:", seen.has(2));

// Numeric sort needs a comparator.
console.log("sorted:", [10, 9, 100].sort((a, b) => a - b)); // [9, 10, 100]

// Integer division, rounding toward zero or down.
console.log("trunc(-7/2):", Math.trunc(-7 / 2), "floor(-7/2):", Math.floor(-7 / 2)); // -3, -4

// BigInt when Numbers would lose precision.
console.log("2^64:", 2n ** 64n);
