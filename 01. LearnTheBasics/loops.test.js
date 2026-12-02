// Tests for 1.1. JSLoops. Run from the DSA folder: node --test
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

const load = (f) => require(path.join(__dirname, "1.1. JSLoops", f));

test("for loop", () => {
  const m = load("1. ForLoop.js");
  assert.deepEqual(m.oneToN(3), [1, 2, 3]);
  assert.deepEqual(m.nToOne(3), [3, 2, 1]);
  assert.deepEqual(m.evensUpTo(7), [0, 2, 4, 6]);
  assert.deepEqual(m.reverseInPlace([1, 2, 3]), [3, 2, 1]);
  assert.deepEqual(m.multiplicationTable(2), [[1, 2], [2, 4]]);
  assert.deepEqual(m.closuresWithLet(), [0, 1, 2]);
  assert.deepEqual(m.closuresWithVar(), [3, 3, 3]);
});

test("while loop", () => {
  const m = load("2. WhileLoop.js");
  assert.equal(m.countDigits(0), 1);
  assert.equal(m.countDigits(-12345), 5);
  assert.equal(m.sumOfDigits(9999), 36);
  assert.equal(m.binarySearch([1, 3, 5, 7, 9], 9), 4);
  assert.equal(m.binarySearch([1, 3, 5], 4), -1);
  assert.equal(m.collatzSteps(6), 8);
  assert.equal(m.firstPowerOfTwoAtLeast(100), 128);
});

test("do...while loop", () => {
  const m = load("3. DoWhileLoop.js");
  assert.deepEqual(m.digitsOf(0), [0]);
  assert.deepEqual(m.digitsOf(9081), [9, 0, 8, 1]);
  assert.equal(m.toBase(10, 2), "1010");
  assert.equal(m.toBase(255, 16), "ff");
  assert.deepEqual(m.runsWhenFalse(), { whileRuns: 0, doWhileRuns: 1 });
});

test("for...of loop", () => {
  const m = load("4. ForOfLoop.js");
  assert.equal(m.sum([1, 2, 3]), 6);
  assert.equal(m.indexOfMax([4, 9, 2]), 1);
  assert.equal(m.countVowels("JavaScript"), 3);
  assert.equal(m.charCount("a😀b"), 3);
  assert.deepEqual([...m.invertMap(new Map([["a", 1]]))], [[1, "a"]]);
  assert.deepEqual(m.intersection([1, 2, 2, 3], [2, 3, 4]), [2, 3]);
  assert.equal(m.sumObjectValues({ x: 1, y: 2 }), 3);
  assert.deepEqual(m.rangeToArray(0, 10, 3), [0, 3, 6, 9]);
});

test("for...in loop", () => {
  const m = load("5. ForInLoop.js");
  assert.deepEqual(m.keysOf({ a: 1, b: 2 }), ["a", "b"]);
  assert.equal(m.letterFrequency("banana").mostCommon, "a");
  const child = Object.create({ inherited: true });
  child.own = 1;
  assert.deepEqual(m.keysOf(child), ["own", "inherited"]);
  assert.deepEqual(m.ownKeys(child), ["own"]);
  assert.deepEqual(m.forInOnArray(), ["0", "1", "extra"]);
});

test("array methods", () => {
  const m = load("6. ArrayMethods.js");
  const nums = [1, 2, 3, 4, 5, 6];
  assert.deepEqual(m.logEach(["a", "b"]), ["0:a", "1:b"]);
  assert.deepEqual(m.squares([1, 2, 3]), [1, 4, 9]);
  assert.deepEqual(m.evens(nums), [2, 4, 6]);
  assert.equal(m.total(nums), 21);
  assert.equal(m.total([]), 0);
  assert.equal(m.sumOfEvenSquares(nums), 56);
  assert.equal(m.firstOver(nums, 3), 4);
  assert.equal(m.indexOver(nums, 10), -1);
  assert.equal(m.anyNegative(nums), false);
  assert.equal(m.allPositive(nums), true);
  assert.deepEqual(m.zeros(3), [0, 0, 0]);
  assert.deepEqual(m.rangeArray(4), [0, 1, 2, 3]);
  const g = m.grid(2, 2);
  g[0][0] = 1;
  assert.deepEqual(g, [[1, 0], [0, 0]]);
  assert.equal(m.entriesToString({ page: 2, sort: "asc" }), "page=2&sort=asc");
});

test("break / continue / labels", () => {
  const m = load("7. BreakContinueLabels.js");
  assert.equal(m.firstNegativeIndex([3, 1, -4, -1]), 2);
  assert.equal(m.firstNegativeIndex([1]), -1);
  assert.equal(m.sumSkippingMultiplesOf3(10), 37);
  assert.deepEqual(m.findInMatrix([[1, 2], [3, 4], [5, 6]], 5), [2, 0]);
  assert.equal(m.findInMatrix([[1]], 9), null);
  assert.equal(m.rowsWithoutZero([[1, 2], [0, 3], [4, 5]]), 2);
  assert.equal(m.hasPairWithSum([2, 7, 11], 9), true);
  assert.equal(m.hasPairWithSum([2, 7, 11], 10), false);
});

test("async loops", async () => {
  const m = load("8. AsyncLoops.js");
  assert.deepEqual(await m.sequential([1, 2, 3]), [1, 2, 3]);
  assert.deepEqual(await m.parallel([1, 2, 3]), [1, 2, 3]);
  assert.equal(await m.forEachDoesNotWait([1, 2, 3]), 0);
  assert.deepEqual(await m.collectTicks(3), [1, 2, 3]);
});
