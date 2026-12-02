// 6. Array iteration methods: loops written as function calls.
// They read well, but you can't `break` out of forEach, and each pass is still O(n).

const nums = [1, 2, 3, 4, 5, 6];

// forEach: side effects only, returns undefined. `return` inside just skips to the next item.
function logEach(arr) {
  const out = [];
  arr.forEach((x, i) => out.push(`${i}:${x}`));
  return out;
}

// map: transform each item -> new array of the same length.
const squares = (arr) => arr.map((x) => x * x);

// filter: keep items that pass the test.
const evens = (arr) => arr.filter((x) => x % 2 === 0);

// reduce: fold the array into one value. Always pass an initial value.
const total = (arr) => arr.reduce((acc, x) => acc + x, 0);

// Chaining: sum of squares of the even numbers.
const sumOfEvenSquares = (arr) => arr.filter((x) => x % 2 === 0).map((x) => x * x).reduce((a, b) => a + b, 0);

// Early-exit methods. These DO stop as soon as the answer is known.
const firstOver = (arr, limit) => arr.find((x) => x > limit); // value or undefined
const indexOver = (arr, limit) => arr.findIndex((x) => x > limit); // index or -1
const anyNegative = (arr) => arr.some((x) => x < 0);
const allPositive = (arr) => arr.every((x) => x > 0);

// Building arrays without a manual loop.
const zeros = (n) => new Array(n).fill(0);
const rangeArray = (n) => Array.from({ length: n }, (_, i) => i);
const grid = (rows, cols) => Array.from({ length: rows }, () => new Array(cols).fill(0));
// Gotcha: new Array(rows).fill(new Array(cols)) shares ONE inner array across every row.

// Object helpers for looping over objects.
const entriesToString = (obj) => Object.entries(obj).map(([k, v]) => `${k}=${v}`).join("&");

module.exports = {
  logEach, squares, evens, total, sumOfEvenSquares,
  firstOver, indexOver, anyNegative, allPositive,
  zeros, rangeArray, grid, entriesToString,
};

if (require.main === module) {
  console.log("forEach:", logEach(["a", "b"]));
  console.log("map:", squares(nums), "filter:", evens(nums), "reduce:", total(nums));
  console.log("chained:", sumOfEvenSquares(nums));
  console.log("find:", firstOver(nums, 3), "findIndex:", indexOver(nums, 3));
  console.log("some:", anyNegative(nums), "every:", allPositive(nums));
  console.log("Array.from:", rangeArray(5), "grid:", grid(2, 3));
  console.log("Object.entries:", entriesToString({ page: 2, sort: "asc" }));
}
