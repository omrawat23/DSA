// Task Scheduler With Dependencies (Medium)
//
// 1. IN PLAIN WORDS
//   tasks maps each name to the names it depends on. Return groups: everything in one group can run at
//   the same time, and each group only needs earlier groups. Return [] if there is a cycle.
//
// 2. EXAMPLES
//   { deploy: ["build"], build: ["install"], test: ["build"], install: [] }
//   -> [["install"], ["build"], ["deploy", "test"]]
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check task-batches

// Move 2: the dumbest thing that works
function brute(tasks) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(tasks) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
