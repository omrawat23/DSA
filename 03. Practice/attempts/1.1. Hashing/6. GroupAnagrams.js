// LeetCode 49 · Group Anagrams (Medium)
// https://leetcode.com/problems/group-anagrams/
//
// 1. IN PLAIN WORDS
//   Put words that are anagrams of each other into the same group.
//   Traps: keep duplicate words. "" is a word and gets a group. Any order is fine.
//
// 2. EXAMPLES
//   ["eat", "tea", "tan", "ate", "nat", "bat"]
//        -> [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
//   [""]        -> [[""]]
//   ["a", "a"]  -> [["a", "a"]]
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 49

// Move 2: the dumbest thing that works
function brute(strs) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(strs) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
