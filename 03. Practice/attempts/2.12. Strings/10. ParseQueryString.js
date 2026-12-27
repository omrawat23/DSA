// Parse a Query String Into an Object (Medium)
//
// 1. IN PLAIN WORDS
//   Turn "?user[name]=amy&tags[]=js" into { user: { name: "amy" }, tags: ["js"] }. All values are text.
//   Rules used here (there is no official standard, so say yours out loud): a[b] goes into an object,
//   a[] adds to a list, a repeated plain key keeps the last value, "+" means a space.
//
// 2. EXAMPLES
//   "?user[name]=amy&user[age]=3"  -> { user: { name: "amy", age: "3" } }
//   "tags[]=a&tags[]=b&q=x+y"      -> { tags: ["a", "b"], q: "x y" }
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check parse-query

// Move 2: the dumbest thing that works
function brute(query) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(query) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
