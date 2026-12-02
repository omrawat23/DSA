// 1. The classic `for` loop: for (init; condition; update) { ... }
// Use it when you need the index, a custom step, or to walk backwards.

// Count up: 1..n
function oneToN(n) {
  const out = [];
  for (let i = 1; i <= n; i++) out.push(i);
  return out;
}

// Count down: n..1
function nToOne(n) {
  const out = [];
  for (let i = n; i >= 1; i--) out.push(i);
  return out;
}

// Custom step: every even number from 0 to n
function evensUpTo(n) {
  const out = [];
  for (let i = 0; i <= n; i += 2) out.push(i);
  return out;
}

// Two pointers in one loop header (comma operator): reverse an array in place.
function reverseInPlace(arr) {
  for (let i = 0, j = arr.length - 1; i < j; i++, j--) {
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Nested loops: an n x n multiplication table. Two nested loops over n = O(n^2).
function multiplicationTable(n) {
  const table = [];
  for (let i = 1; i <= n; i++) {
    const row = [];
    for (let j = 1; j <= n; j++) row.push(i * j);
    table.push(row);
  }
  return table;
}

// Gotcha: `let` makes a fresh binding per iteration; `var` shares one across the whole loop.
function closuresWithLet() {
  const fns = [];
  for (let i = 0; i < 3; i++) fns.push(() => i);
  return fns.map((f) => f()); // [0, 1, 2]
}

function closuresWithVar() {
  const fns = [];
  for (var i = 0; i < 3; i++) fns.push(() => i);
  return fns.map((f) => f()); // [3, 3, 3]
}

module.exports = { oneToN, nToOne, evensUpTo, reverseInPlace, multiplicationTable, closuresWithLet, closuresWithVar };

if (require.main === module) {
  console.log("1..5:", oneToN(5));
  console.log("5..1:", nToOne(5));
  console.log("evens to 10:", evensUpTo(10));
  console.log("reverse:", reverseInPlace([1, 2, 3, 4]));
  console.table(multiplicationTable(4));
  console.log("let closures:", closuresWithLet(), "var closures:", closuresWithVar());
}
