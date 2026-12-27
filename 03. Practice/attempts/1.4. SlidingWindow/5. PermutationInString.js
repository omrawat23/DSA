// LeetCode 567 · Permutation in String (Medium)
// https://leetcode.com/problems/permutation-in-string/
//
// 1. IN PLAIN WORDS
//   Does s2 contain some rearrangement of s1 as a contiguous piece?
//   Traps: s1 is the one being rearranged. s1 longer than s2 -> false. Letters a-z.
//
// 2. EXAMPLES
//   "ab", "eidbaooo"  -> true    "ba"
//   "ab", "eidboaoo"  -> false   b and a are never side by side
//   "abc", "ab"       -> false   too short
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 567

// Move 2: the dumbest thing that works
function brute(s1, s2) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(s1, s2) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
