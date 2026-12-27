// Same Frequency Squared (Easy)
//
// 1. IN PLAIN WORDS
//   Does b contain the square of every number in a, the same number of times? Any order.
//
// 2. EXAMPLES
//   [1, 2, 3], [4, 1, 9]  -> true
//   [1, 2, 1], [4, 4, 1]  -> false   needs two 1s and one 4
//   [1, 2], [1]           -> false
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each number in a, search b for its square and cross it off.
//   Both the search and the crossing off are loops.
//
// 4. THE PROPERTY
//   Only counts matter, not order. This is Valid Anagram with a square in the middle.
//
// FROM YOUR NOTION
//   you had both versions. The object one is fine; a Map keeps the keys as numbers.

// ---------------------------------------------------------------
// WAY 1 · Search and cross off
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function squaredFrequencyBrute(a, b) {
  if (a.length !== b.length) {
    return false;
  }

  const remaining = [...b];

  for (const num of a) {
    const position = remaining.indexOf(num * num);

    if (position === -1) {
      return false;
    }

    remaining.splice(position, 1);
  }

  return true;
}

// ---------------------------------------------------------------
// WAY 2 · Count, then spend (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function squaredFrequency(a, b) {
  if (a.length !== b.length) {
    return false;
  }

  // Step 1: how many of each number does b have?
  const available = new Map();

  for (const num of b) {
    const oldCount = available.get(num) || 0;
    available.set(num, oldCount + 1);
  }

  // Step 2: each number in a spends one square
  for (const num of a) {
    const square = num * num;
    const count = available.get(square) || 0;
    //> num, square, count, available

    if (count === 0) {
      return false;
    }

    available.set(square, count - 1);
  }

  return true;
}

// DRY RUN of squaredFrequency   (your own input: npm run dry squared-frequency ...)
//   input: [1,2,3], [4,1,9]
//
//   num | square | count | available
//   ----|--------|-------|----------------
//   1   | 1      | 1     | {4→1, 1→1, 9→1}
//   2   | 4      | 1     | {4→1, 1→0, 9→1}
//   3   | 9      | 1     | {4→0, 1→0, 9→1}
//
//   answer: true

// COMPARE
//   way                    time     space   right when
//   Search and cross off   O(n^2)   O(n)    small lists
//   Count, then spend      O(n)     O(n)    the default answer
//
// REMEMBER
//   "Same things in any order" -> compare counts.

module.exports = { squaredFrequencyBrute, squaredFrequency };
