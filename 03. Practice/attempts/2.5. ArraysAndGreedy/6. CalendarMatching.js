// Calendar Matching (Hard)
// On your AlgoExpert list: number 73
//
// 1. IN PLAIN WORDS
//   Two people each have a list of meetings and working hours. List every free slot of at
//   least the given number of minutes that suits both. Times look like "9:30".
//
// 2. EXAMPLES
//   A busy 9:00-10:30, 12:00-13:00, works 9:00-14:00
//   B busy 10:00-11:30, works 10:00-15:00, 30 minutes  -> 11:30-12:00 and 13:00-14:00
//
// Fill this in BEFORE you look at the solution.
//   Brute force cost:
//   The inner loop only answers:
//   Closed question ("have I seen...?"):
//   Property, and the tool it leads to:
//
// Check with: npm run check calendar-matching

// Move 2: the dumbest thing that works
function brute(meetingsA, hoursA, meetingsB, hoursB, duration) {
  return "TODO";
}

// Move 5: the fast one, built from the property
function best(meetingsA, hoursA, meetingsB, hoursB, duration) {
  return "TODO";
}

// Day 0 solved: __   Day 2 closed book: __   Day 7: __   Day 30 out loud: __

module.exports = { brute, best };
