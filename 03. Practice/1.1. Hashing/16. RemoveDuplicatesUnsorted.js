// Remove Duplicates (Unsorted) (Easy)
//
// 1. IN PLAIN WORDS
//   Return the values without repeats, keeping the order of first appearance.
//
// 2. EXAMPLES
//   [4, 1, 4, 2, 1]  -> [4, 1, 2]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   includes() scans the result again for every value.
//
// 4. THE PROPERTY
//   "Did I keep this one already?" is a lookup -> Set.
//
// FROM YOUR NOTION
//   you had the includes version and the one-line Set version.

// ---------------------------------------------------------------
// WAY 1 · includes
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function uniqueBrute(values) {
  const result = [];

  for (const value of values) {
    if (!result.includes(value)) {
      result.push(value);
    }
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Set beside the result (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function unique(values) {
  const seen = new Set();
  const result = [];

  for (const value of values) {
    //> value, seen, keep: !seen.has(value)
    if (!seen.has(value)) {
      seen.add(value);
      result.push(value);
    }
  }

  return result;
}

// DRY RUN of unique   (your own input: npm run dry remove-duplicates ...)
//   input: [4,1,4,2,1]
//
//   value | seen      | keep
//   ------|-----------|------
//   4     | {}        | true
//   1     | {4}       | true
//   4     | {4, 1}    | false
//   2     | {4, 1}    | true
//   1     | {4, 1, 2} | false
//
//   answer: [4, 1, 2]

// ---------------------------------------------------------------
// WAY 3 · Spread a Set
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
// A Set drops repeats and keeps insertion order.
function uniqueSpread(values) {
  return [...new Set(values)];
}

// COMPARE
//   way                     time     space   right when
//   includes                O(n^2)   O(n)    a handful of values
//   Set beside the result   O(n)     O(n)    you want to see each step
//   Spread a Set            O(n)     O(n)    everyday code
//
// REMEMBER
//   Sorted input -> compare with the last kept value (LC 26). Unsorted -> Set.

module.exports = { uniqueBrute, unique, uniqueSpread };
