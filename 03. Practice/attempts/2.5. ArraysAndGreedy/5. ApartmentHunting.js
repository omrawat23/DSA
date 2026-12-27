// Apartment Hunting (Hard)
// On your AlgoExpert list: number 72
//
// 1. IN PLAIN WORDS
//   Each block says which buildings it has. Choose the block where the FARTHEST building you
//   need is as close as possible. Return the first best index.
//
// 2. EXAMPLES
//   blocks: 0 school | 1 gym | 2 gym, school | 3 school | 4 school, store   need: gym, school, store
//   The answer is 3: the gym is 1 away, the school 0, the store 1. The farthest is 1.
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check apartment-hunting

// Move 2: the dumbest thing that works
function brute(blocks, needs) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(blocks, needs) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
