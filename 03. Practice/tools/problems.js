// Every problem in one place: its file, example answers, and random inputs.
// Used by practice.test.js, check.js and dry-run.js.
const copy = (value) => JSON.parse(JSON.stringify(value));
const { int, list, word } = require("./random.js");

// How to call a solution
const call = (fn, args) => fn(...args);
const inPlace = (fn, args) => {
  fn(...args);
  return args[0];
};
const keptPart = (fn, args) => {
  const k = fn(...args);
  if (!Number.isInteger(k)) {
    return k;
  }
  return args[0].slice(0, k);
};
// For classes: [constructor input, list of queries] -> list of answers
const queries = (method) => (Class, args) => {
  const object = new Class(args[0]);
  return args[1].map((query) => object[method](...query));
};
const randomizedSet = (Class, args) => {
  const set = new Class();
  return args[0].map(([method, value]) => {
    if (method !== "getRandom") {
      return set[method](value);
    }
    // Random answers can't be compared, so collect many picks and sort them
    const picks = new Set();
    for (let i = 0; i < 300; i++) {
      picks.add(set.getRandom());
    }
    return [...picks].sort((a, b) => a - b);
  });
};

// For answers that may come in any order
const sortEach = (groups) => groups.map((group) => [...group].sort());
const anyOrder = (items) => [...items].map((x) => JSON.stringify(x)).sort();
const groupsAnyOrder = (groups) => anyOrder(sortEach(groups));

// A pair is right if it is legal and hits the target
const pairCheck = (offset) => (answer, args) => {
  const [nums, target] = args;
  if (!Array.isArray(answer)) {
    return answer;
  }
  if (answer.length === 0) {
    return "none";
  }
  const [i, j] = answer.map((position) => position - offset);
  return i !== j && nums[i] + nums[j] === target ? "valid pair" : answer;
};

const board = (rows) => rows.map((row) => row.split(""));
const goodBoard = [
  "53..7....", "6..195...", ".98....6.", "8...6...3", "4..8.3..1",
  "7...2...6", ".6....28.", "...419..5", "....8..79",
];
const boxClash = ["8........", ".8......."].concat(new Array(7).fill("........."));
const rowClash = ["5...5...."].concat(new Array(8).fill("........."));
const colClash = ["5........", ".........", ".........", "5........"].concat(new Array(5).fill("........."));

const problems = [
  // 1.1 Hashing
  { lc: 1, algo: 1, title: "Two Sum", level: "E", file: "1.1. Hashing/1. TwoSum.js",
    cases: [[[[2, 7, 11, 15], 9], [0, 1]], [[[3, 2, 4], 6], [1, 2]], [[[3, 3], 6], [0, 1]], [[[-3, 4, 3, 90], 0], [0, 2]]],
    dry: [[3, 2, 4], 6], normalize: pairCheck(0), random: () => [list(int(2, 8), -6, 6), int(-8, 8)] },
  { lc: 217, title: "Contains Duplicate", level: "E", file: "1.1. Hashing/2. ContainsDuplicate.js",
    cases: [[[[1, 2, 3, 1]], true], [[[1, 2, 3, 4]], false], [[[]], false], [[[0, 0]], true]],
    random: () => [list(int(0, 7), -9, 9)] },
  { lc: 347, title: "Top K Frequent Elements", level: "M", file: "1.1. Hashing/3. TopKFrequent.js",
    cases: [[[[1, 1, 1, 2, 2, 3], 2], [1, 2]], [[[1], 1], [1]], [[[4, -1, 4, -1, -1], 1], [-1]], [[[10, 9, 10, 9, 1], 2], [9, 10]]],
    // With ties several answers are right, so compare how often the picks appear
    normalize: (answer, args) => Array.isArray(answer)
      ? [new Set(answer).size, answer.map((v) => args[0].filter((x) => x === v).length).sort((a, b) => a - b)] : answer,
    random: () => { const nums = list(int(1, 14), -4, 4); return [nums, int(1, new Set(nums).size)]; } },
  { lc: 128, algo: 43, title: "Longest Consecutive Sequence", level: "M", file: "1.1. Hashing/4. LongestConsecutive.js",
    cases: [[[[100, 4, 200, 1, 3, 2]], 4], [[[1, 2, 0, 1]], 3], [[[]], 0], [[[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], 9]],
    random: () => [list(int(0, 12), -8, 8)] },
  { lc: 242, title: "Valid Anagram", level: "E", file: "1.1. Hashing/5. ValidAnagram.js",
    cases: [[["anagram", "nagaram"], true], [["rat", "car"], false], [["a", "ab"], false], [["aacc", "ccac"], false], [["", ""], true]],
    dry: ["aacc", "ccac"], random: () => { const n = int(0, 5); return [word(n, "abc"), word(n, "abc")]; } },
  { lc: 49, algo: 39, title: "Group Anagrams", level: "M", file: "1.1. Hashing/6. GroupAnagrams.js",
    cases: [[[["eat", "tea", "tan", "ate", "nat", "bat"]], [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]], [[[""]], [[""]]], [[["a", "a"]], [["a", "a"]]], [[["bdddddddddd", "bbbbbbbbbbc"]], [["bbbbbbbbbbc"], ["bdddddddddd"]]]],
    normalize: (answer) => (Array.isArray(answer) ? groupsAnyOrder(answer) : answer),
    random: () => [Array.from({ length: int(0, 8) }, () => word(int(0, 3), "abc"))] },
  { lc: 36, title: "Valid Sudoku", level: "M", file: "1.1. Hashing/7. ValidSudoku.js",
    cases: [[[board(goodBoard)], true], [[board(boxClash)], false], [[board(rowClash)], false], [[board(colClash)], false], [[board(new Array(9).fill("........."))], true]],
    dry: [board(boxClash)],
    random: () => { const b = board(new Array(9).fill(".........")); for (let i = 0; i < 9; i++) { b[int(0, 8)][int(0, 8)] = String(int(1, 9)); } return [b]; } },
  { lc: 380, title: "Insert Delete GetRandom O(1)", level: "M", optional: true, file: "1.1. Hashing/8. InsertDeleteGetRandom.js",
    run: randomizedSet, methods: ["insert(val)", "remove(val)", "getRandom()"],
    cases: [[[[["insert", 1], ["remove", 2], ["insert", 2], ["getRandom"], ["remove", 1], ["insert", 2], ["getRandom"]]], [true, false, true, [1, 2], true, false, [2]]],
      [[[["insert", 5], ["insert", 6], ["insert", 7], ["remove", 5], ["getRandom"], ["remove", 7], ["remove", 6], ["insert", 6], ["getRandom"]]], [true, true, true, true, [6, 7], true, true, true, [6]]]],
    dry: [[["insert", 10], ["insert", 20], ["insert", 30], ["remove", 10], ["remove", 20]]],
    random: () => [[...Array.from({ length: int(1, 15) }, () => [["insert", "remove"][int(0, 1)], int(0, 3)]), ["insert", 9], ["getRandom"]]] },

  // 1.2 Prefix sums
  { lc: 303, title: "Range Sum Query - Immutable", level: "E", file: "1.2. PrefixSums/1. RangeSumQuery.js",
    run: queries("sumRange"), methods: ["sumRange(left, right)"],
    cases: [[[[-2, 0, 3, -5, 2, -1], [[0, 2], [2, 5], [0, 5], [3, 3]]], [1, -1, -3, -5]]],
    random: () => { const nums = list(int(1, 8), -9, 9); const left = int(0, nums.length - 1); return [nums, [[left, int(left, nums.length - 1)], [0, nums.length - 1]]]; } },
  { lc: 724, title: "Find Pivot Index", level: "E", file: "1.2. PrefixSums/2. FindPivotIndex.js",
    cases: [[[[1, 7, 3, 6, 5, 6]], 3], [[[1, 2, 3]], -1], [[[2, 1, -1]], 0], [[[-1, 1, 5]], 2]],
    random: () => [list(int(1, 7), -3, 3)] },
  { lc: 238, title: "Product of Array Except Self", level: "M", file: "1.2. PrefixSums/3. ProductExceptSelf.js",
    cases: [[[[1, 2, 3, 4]], [24, 12, 8, 6]], [[[-1, 1, 0, -3, 3]], [0, 0, 9, 0, 0]], [[[0, 0]], [0, 0]]],
    random: () => [list(int(2, 7), -4, 4)] },
  { lc: 560, title: "Subarray Sum Equals K", level: "M", file: "1.2. PrefixSums/4. SubarraySumEqualsK.js",
    cases: [[[[1, 1, 1], 2], 2], [[[1, 2, 3], 3], 2], [[[1, -1, 0], 0], 3], [[[1], 0], 0]],
    dry: [[1, 2, 3, -3, 3], 3], random: () => [list(int(1, 10), -3, 3), int(-4, 4)] },
  { lc: 525, title: "Contiguous Array", level: "M", file: "1.2. PrefixSums/5. ContiguousArray.js",
    cases: [[[[0, 1]], 2], [[[0, 1, 0]], 2], [[[0, 0, 1, 0, 0, 0, 1, 1]], 6], [[[0, 0]], 0]],
    dry: [[0, 0, 1, 0, 0, 0, 1, 1]], random: () => [list(int(1, 14), 0, 1)] },
  { lc: 974, title: "Subarray Sums Divisible by K", level: "M", optional: true, file: "1.2. PrefixSums/6. SubarraySumsDivisibleByK.js",
    cases: [[[[4, 5, 0, -2, -3, 1], 5], 7], [[[5], 9], 0], [[[5, 0], 5], 3], [[[-1, 2, 9], 2], 2]],
    random: () => [list(int(1, 10), -7, 7), int(2, 6)] },
  { lc: 304, title: "Range Sum Query 2D - Immutable", level: "M", optional: true, file: "1.2. PrefixSums/7. RangeSumQuery2D.js",
    run: queries("sumRegion"), methods: ["sumRegion(row1, col1, row2, col2)"],
    cases: [[[[[3, 0, 1], [5, 6, 3], [1, 2, 0]], [[0, 0, 1, 1], [1, 1, 2, 2], [2, 0, 2, 0], [0, 0, 2, 2]]], [14, 11, 1, 21]]],
    random: () => { const rows = int(1, 4); const cols = int(1, 4); const r = int(0, rows - 1); const c = int(0, cols - 1);
      return [Array.from({ length: rows }, () => list(cols, -5, 5)), [[r, c, int(r, rows - 1), int(c, cols - 1)]]]; } },

  // 1.3 Two pointers
  { lc: 125, algo: 13, title: "Valid Palindrome", level: "E", file: "1.3. TwoPointers/1. ValidPalindrome.js",
    cases: [[["A man, a plan, a canal: Panama"], true], [["race a car"], false], [[" "], true], [["0P"], false], [[".,"], true], [["a."], true]],
    dry: ["No, on!"], random: () => [word(int(0, 6), "aAb0, ")] },
  { lc: 283, algo: 17, title: "Move Zeroes", level: "E", file: "1.3. TwoPointers/2. MoveZeroes.js", run: inPlace,
    note: "Change nums in place. Return nothing.",
    cases: [[[[0, 1, 0, 3, 12]], [1, 3, 12, 0, 0]], [[[0]], [0]], [[[1, 2]], [1, 2]]],
    random: () => [list(int(1, 9), -1, 2)] },
  { lc: 26, title: "Remove Duplicates from Sorted Array", level: "E", file: "1.3. TwoPointers/3. RemoveDuplicates.js", run: keptPart,
    note: "Change nums in place and return k. The checker looks at the first k values.",
    cases: [[[[1, 1, 2]], [1, 2]], [[[0, 0, 1, 1, 1, 2, 2, 3]], [0, 1, 2, 3]], [[[7]], [7]]],
    dry: [[0, 0, 1, 1, 2]], random: () => [list(int(1, 10), -3, 3).sort((a, b) => a - b)] },
  { lc: 167, title: "Two Sum II - Input Array Is Sorted", level: "M", file: "1.3. TwoPointers/4. TwoSumII.js",
    cases: [[[[2, 7, 11, 15], 9], [1, 2]], [[[2, 3, 4], 6], [1, 3]], [[[-1, 0], -1], [1, 2]], [[[1, 3, 4, 5, 7, 11], 9], [3, 4]]],
    normalize: pairCheck(1), dry: [[1, 3, 4, 5, 7, 11], 9], random: () => [list(int(2, 8), -6, 6).sort((a, b) => a - b), int(-8, 8)] },
  { lc: 15, algo: 15, title: "3Sum", level: "M", file: "1.3. TwoPointers/5. ThreeSum.js",
    cases: [[[[-1, 0, 1, 2, -1, -4]], [[-1, -1, 2], [-1, 0, 1]]], [[[0, 1, 1]], []], [[[0, 0, 0, 0]], [[0, 0, 0]]]],
    normalize: (answer) => (Array.isArray(answer) ? anyOrder(answer.map((t) => [...t].sort((a, b) => a - b))) : answer),
    random: () => [list(int(3, 11), -5, 5)] },
  { lc: 11, title: "Container With Most Water", level: "M", file: "1.3. TwoPointers/6. ContainerWithMostWater.js",
    cases: [[[[1, 8, 6, 2, 5, 4, 8, 3, 7]], 49], [[[1, 1]], 1], [[[4, 3, 2, 1, 4]], 16]],
    random: () => [list(int(2, 10), 0, 9)] },
  { lc: 42, algo: 51, title: "Trapping Rain Water", level: "H", file: "1.3. TwoPointers/7. TrappingRainWater.js",
    cases: [[[[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], 6], [[[4, 2, 0, 3, 2, 5]], 9], [[[1, 2, 3]], 0], [[[]], 0]],
    dry: [[4, 2, 0, 3, 2, 5]], random: () => [list(int(0, 11), 0, 6)] },
  { lc: 75, title: "Sort Colors", level: "M", optional: true, file: "1.3. TwoPointers/8. SortColors.js", run: inPlace,
    note: "Change nums in place. Return nothing.",
    cases: [[[[2, 0, 2, 1, 1, 0]], [0, 0, 1, 1, 2, 2]], [[[2, 0, 1]], [0, 1, 2]], [[[1]], [1]]],
    random: () => [list(int(1, 10), 0, 2)] },

  // 1.4 Sliding window
  { lc: 121, title: "Best Time to Buy and Sell Stock", level: "E", file: "1.4. SlidingWindow/1. BestTimeToBuyAndSellStock.js",
    cases: [[[[7, 1, 5, 3, 6, 4]], 5], [[[7, 6, 4, 3, 1]], 0], [[[2, 4, 1]], 2], [[[5]], 0]],
    random: () => [list(int(1, 9), 0, 12)] },
  { lc: 3, algo: 68, title: "Longest Substring Without Repeating Characters", level: "M", file: "1.4. SlidingWindow/2. LongestSubstringWithoutRepeating.js",
    cases: [[["abcabcbb"], 3], [["bbbbb"], 1], [["pwwkew"], 3], [["abba"], 2], [[""], 0]],
    dry: ["pwwkew"], random: () => [word(int(0, 12), "abcd ")] },
  { lc: 209, title: "Minimum Size Subarray Sum", level: "M", file: "1.4. SlidingWindow/3. MinimumSizeSubarraySum.js",
    cases: [[[7, [2, 3, 1, 2, 4, 3]], 2], [[4, [1, 4, 4]], 1], [[11, [1, 1, 1, 1]], 0]],
    random: () => [int(1, 25), list(int(1, 9), 1, 7)] },
  { lc: 424, title: "Longest Repeating Character Replacement", level: "M", file: "1.4. SlidingWindow/4. LongestRepeatingCharacterReplacement.js",
    cases: [[["ABAB", 2], 4], [["AABABBA", 1], 4], [["ABC", 0], 1]],
    dry: ["AABABBA", 1], random: () => [word(int(1, 12), "ABC"), int(0, 4)] },
  { lc: 567, title: "Permutation in String", level: "M", file: "1.4. SlidingWindow/5. PermutationInString.js",
    cases: [[["ab", "eidbaooo"], true], [["ab", "eidboaoo"], false], [["abc", "ab"], false], [["adc", "dcda"], true]],
    random: () => [word(int(1, 4), "abc"), word(int(1, 9), "abcd")] },
  { lc: 76, algo: 83, title: "Minimum Window Substring", level: "H", file: "1.4. SlidingWindow/6. MinimumWindowSubstring.js",
    cases: [[["ADOBECODEBANC", "ABC"], "BANC"], [["a", "a"], "a"], [["a", "aa"], ""], [["ABAACBAB", "ABC"], "ACB"]],
    // Two shortest windows can tie, so compare length and check it is inside s
    normalize: (answer, args) => (typeof answer === "string" && args[0].includes(answer)
      ? [answer.length, [...args[1]].every((x) => [...answer].filter((y) => y === x).length >= [...args[1]].filter((y) => y === x).length)] : answer),
    random: () => [word(int(1, 12), "abcd"), word(int(1, 4), "abc")] },
  { lc: 239, title: "Sliding Window Maximum", level: "H", optional: true, file: "1.4. SlidingWindow/7. SlidingWindowMaximum.js",
    cases: [[[[1, 3, -1, -3, 5, 3, 6, 7], 3], [3, 3, 5, 5, 6, 7]], [[[1], 1], [1]], [[[9, 8, 7], 2], [9, 8]]],
    random: () => { const nums = list(int(1, 12), -6, 6); return [nums, int(1, nums.length)]; } },
  { lc: 992, title: "Subarrays with K Different Integers", level: "H", optional: true, file: "1.4. SlidingWindow/8. SubarraysWithKDifferentIntegers.js",
    cases: [[[[1, 2, 1, 2, 3], 2], 7], [[[1, 2, 1, 3, 4], 3], 3], [[[1, 1], 2], 0]],
    random: () => { const nums = list(int(1, 11), 1, 4); return [nums, int(1, nums.length)]; } },
];

problems.push(...require("./problems-notion.js"));
problems.push(...require("./problems-lists.js"));

for (const problem of problems) {
  problem.run = problem.run || call;
  problem.normalize = problem.normalize || ((answer) => answer);
}

// Text form, so -0 equals 0 and arrays compare by content
const text = (problem, answer, args) => {
  const value = problem.normalize(answer, args);
  return value === undefined ? "undefined" : JSON.stringify(value);
};
const sameAnswer = (problem, got, expected, args) =>
  text(problem, got, args) === text(problem, expected, args);

// By LeetCode number, or by name for problems without one
const findProblem = (id) => problems.find((problem) => String(problem.lc) === String(id));

module.exports = { problems, findProblem, copy, sameAnswer };
