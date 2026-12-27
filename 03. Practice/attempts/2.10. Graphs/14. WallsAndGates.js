// LeetCode 286 · Walls and Gates (Medium)
// https://leetcode.com/problems/walls-and-gates/
//
// 1. IN PLAIN WORDS
//   -1 is a wall, 0 a gate, 2147483647 an empty room. Fill each room with the number of steps to its
//   nearest gate. Unreachable rooms stay as they are.
//
// 2. EXAMPLES
//   a row [0, room, room, -1, room]  -> [0, 1, 2, -1, room]
//
// NOTE: Change rooms in place. Return nothing.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check 286

// Move 2: the dumbest thing that works
function brute(rooms) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(rooms) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
