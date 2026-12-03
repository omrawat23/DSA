// Tests for Step 2 (patterns). Run from the DSA folder: node --test
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

const load = (p) => require(path.join(__dirname, p));
const hash = (f) => load("2.1. Hashing/" + f);
const tp = (f) => load("2.2. TwoPointers/" + f);

test("hashing: two sum", () => {
  const { twoSumBrute, twoSum, twoSumObject } = hash("1. TwoSum.js");
  for (const fn of [twoSumBrute, twoSum, twoSumObject]) {
    assert.deepEqual(fn([2, 7, 11, 15], 9), [0, 1]);
    assert.deepEqual(fn([3, 2, 4], 6), [1, 2]);
    assert.deepEqual(fn([3, 3], 6), [0, 1]);
    assert.deepEqual(fn([-3, 4, 3, 90], 0), [0, 2]);
  }
});

test("hashing: contains duplicate", () => {
  const m = hash("2. ContainsDuplicate.js");
  for (const fn of [m.containsDuplicate, m.containsDuplicateCount, m.containsDuplicateSort]) {
    assert.equal(fn([1, 2, 3, 1]), true);
    assert.equal(fn([1, 2, 3, 4]), false);
    assert.equal(fn([0, 0]), true);
    assert.equal(fn([]), false);
  }
});

test("hashing: top k frequent", () => {
  const { topKFrequent, topKFrequentSort } = hash("3. TopKFrequent.js");
  for (const fn of [topKFrequent, topKFrequentSort]) {
    assert.deepEqual(fn([1, 1, 1, 2, 2, 3], 2), [1, 2]);
    assert.deepEqual(fn([1], 1), [1]);
    assert.deepEqual(fn([4, -1, 4, -1, -1, 2], 2).sort((a, b) => a - b), [-1, 4]);
  }
});

test("hashing: longest consecutive", () => {
  const m = hash("4. LongestConsecutive.js");
  for (const fn of [m.longestConsecutive, m.longestConsecutiveSort, m.longestConsecutiveBrute]) {
    assert.equal(fn([100, 4, 200, 1, 3, 2]), 4);
    assert.equal(fn([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]), 9);
    assert.equal(fn([10]), 1);
    assert.equal(fn([]), 0);
    assert.equal(fn([-2, -1, 0, 1, 9]), 4);
  }
});

test("two pointers: in-place array edits", () => {
  const nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
  const k = tp("1. RemoveDuplicates.js").removeDuplicates(nums);
  assert.equal(k, 5);
  assert.deepEqual(nums.slice(0, k), [0, 1, 2, 3, 4]);

  const z = [0, 1, 0, 3, 12];
  tp("2. MoveZeroes.js").moveZeroes(z);
  assert.deepEqual(z, [1, 3, 12, 0, 0]);

  const c = [2, 0, 2, 1, 1, 0];
  tp("6. SortColors.js").sortColors(c);
  assert.deepEqual(c, [0, 0, 1, 1, 2, 2]);
});

test("two pointers: opposite ends", () => {
  assert.equal(tp("3. ContainerWithMostWater.js").maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]), 49);
  assert.deepEqual(tp("4. TwoSumII.js").twoSumSorted([2, 7, 11, 15], 9), [1, 2]);
  assert.deepEqual(tp("4. TwoSumII.js").twoSumSorted([-1, 0], -1), [1, 2]);
  assert.deepEqual(tp("5. ThreeSum.js").threeSum([-1, 0, 1, 2, -1, -4]), [[-1, -1, 2], [-1, 0, 1]]);
  assert.deepEqual(tp("5. ThreeSum.js").threeSum([0, 0, 0, 0]), [[0, 0, 0]]);

  const { isPalindrome, isPalindromeRegex } = tp("7. ValidPalindrome.js");
  for (const fn of [isPalindrome, isPalindromeRegex]) {
    assert.equal(fn("A man, a plan, a canal: Panama"), true);
    assert.equal(fn("race a car"), false);
    assert.equal(fn(" "), true);
    assert.equal(fn("0P"), false);
  }

  assert.deepEqual(tp("4. TwoSumII.js").twoSumSorted([1, 3, 4, 6, 8, 10, 13], 14), [1, 7]);

  const dupes = [0, 0, 1, 1, 2, 2, 3];
  assert.equal(tp("1. RemoveDuplicates.js").removeDuplicates(dupes), 4);
  assert.deepEqual(dupes, [0, 1, 2, 3, 2, 2, 3]);

  const { trap } = tp("8. TrappingRainWater.js");
  assert.equal(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]), 6);
  assert.equal(trap([4, 2, 0, 3, 2, 5]), 9);

  const { numRescueBoats } = tp("9. BoatsToSavePeople.js");
  assert.equal(numRescueBoats([3, 2, 2, 1], 3), 3);
  assert.equal(numRescueBoats([1, 2], 3), 1);
  assert.equal(numRescueBoats([3, 5, 3, 4], 5), 4);

  assert.deepEqual(tp("10. SquaresOfSortedArray.js").sortedSquares([-4, -1, 0, 3, 10]), [0, 1, 9, 16, 100]);
  assert.deepEqual(tp("10. SquaresOfSortedArray.js").sortedSquares([-7, -3, 2, 3, 11]), [4, 9, 9, 49, 121]);
});

test("hashing: valid anagram", () => {
  const m = hash("5. ValidAnagram.js");
  for (const fn of [m.isAnagram, m.isAnagramMap, m.isAnagramSort]) {
    assert.equal(fn("anagram", "nagaram"), true);
    assert.equal(fn("rat", "car"), false);
    assert.equal(fn("aacc", "ccac"), false);
    assert.equal(fn("", ""), true);
    assert.equal(fn("ab", "abc"), false);
  }
});

test("prefix sums: range sum query", () => {
  const m = load("2.3. PrefixSums/1. RangeSumQuery.js");
  for (const Cls of [m.NumArray, m.NumArrayBrute]) {
    const numArray = new Cls([-2, 0, 3, -5, 2, -1]);
    assert.equal(numArray.sumRange(0, 2), 1);
    assert.equal(numArray.sumRange(2, 5), -1);
    assert.equal(numArray.sumRange(0, 5), -3);
    assert.equal(numArray.sumRange(3, 3), -5);
  }
});

test("prefix sums: subarray sum equals k", () => {
  const m = load("2.3. PrefixSums/2. SubarraySumEqualsK.js");
  for (const fn of [m.subarraySum, m.subarraySumBrute]) {
    assert.equal(fn([1, 1, 1], 2), 2);
    assert.equal(fn([1, 2, 3], 3), 2);
    assert.equal(fn([1, -1, 0], 0), 3);
    assert.equal(fn([5], 5), 1);
  }
});

test("prefix sums: product except self", () => {
  const m = load("2.3. PrefixSums/3. ProductExceptSelf.js");
  for (const fn of [m.productExceptSelf, m.productExceptSelfBrute]) {
    assert.deepEqual(fn([1, 2, 3, 4]), [24, 12, 8, 6]);
    assert.deepEqual(fn([-1, 1, 0, -3, 3]).map((x) => x + 0), [0, 0, 9, 0, 0]);
    assert.deepEqual(fn([2, 5]), [5, 2]);
  }
});

test("prefix sums: contiguous array", () => {
  const m = load("2.3. PrefixSums/4. ContiguousArray.js");
  for (const fn of [m.findMaxLength, m.findMaxLengthBrute]) {
    assert.equal(fn([0, 1]), 2);
    assert.equal(fn([0, 1, 0]), 2);
    assert.equal(fn([0, 0, 1, 0, 0, 0, 1, 1]), 6);
    assert.equal(fn([1, 1, 1]), 0);
  }
});
