// Largest Number in a Nested Array (Easy)
//
// 1. IN PLAIN WORDS
//   Find the largest number, however deeply it is nested. No numbers at all -> null.
//
// 2. EXAMPLES
//   [1, [2, 3], [4, 5]]  -> 5
//   [-3, [-1, [-2]]]     -> -1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Two fixed loops only reach two levels.
//
// 4. THE PROPERTY
//   The max of a list is the max of its items, and an item may be a list itself.
//
// FROM YOUR NOTION
//   your version handled one level, so [1, [2, [9]]] would miss the 9. Starting from
//   -Infinity, as you did, is right; max = 0 fails when every number is negative.

// ---------------------------------------------------------------
// WAY 1 · Flatten first
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function nestedMaxFlat(items) {
  const flat = items.flat(Infinity);
  let max = null;

  for (const num of flat) {
    if (max === null || num > max) {
      max = num;
    }
  }

  return max;
}

// ---------------------------------------------------------------
// WAY 2 · Recursion (write this one)
// time: O(n)   space: O(depth)
// ---------------------------------------------------------------
function nestedMax(items) {
  let max = null;

  for (const item of items) {
    let candidate = item;

    if (Array.isArray(item)) {
      candidate = nestedMax(item); // null if there are no numbers inside
    }

    if (candidate === null) {
      continue;
    }

    if (max === null || candidate > max) {
      max = candidate;
    }
    //> item, candidate, max
  }

  return max;
}

// DRY RUN of nestedMax   (your own input: npm run dry nested-max ...)
//   input: [1,[2,3],[4,5]]
//
//   item   | candidate | max
//   -------|-----------|----
//   1      | 1         | 1
//   2      | 2         | 2
//   3      | 3         | 3
//   [2, 3] | 3         | 3
//   4      | 4         | 4
//   5      | 5         | 5
//   [4, 5] | 5         | 5
//
//   answer: 5

// COMPARE
//   way             time   space      right when
//   Flatten first   O(n)   O(n)       everyday code
//   Recursion       O(n)   O(depth)   the default answer
//
// REMEMBER
//   Each call answers for its own list; the caller compares the answers.

module.exports = { nestedMaxFlat, nestedMax };
