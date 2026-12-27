// LeetCode 72 · Edit Distance (Levenshtein) (Medium)
// https://leetcode.com/problems/edit-distance/
// On your AlgoExpert list: number 25
//
// 1. IN PLAIN WORDS
//   Turn word a into word b by inserting, deleting or replacing one letter at a time.
//   What's the smallest number of steps?
//
// 2. EXAMPLES
//   "horse", "ros"  -> 3
//   "", "ab"        -> 2
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Three choices at every mismatch give 3^n paths, and they keep meeting at the same pair
//   "what's left of a, what's left of b".
//
// 4. THE PROPERTY
//   Compare the last letters. Equal: they cost nothing, look at the shorter words. Different:
//   1 + the best of delete, insert, replace. Each is a smaller pair of prefixes -> 2D table.

// ---------------------------------------------------------------
// WAY 1 · Recursion
// time: O(3^(n + m))   space: O(n + m)
// ---------------------------------------------------------------
function editDistanceBrute(a, b) {
  // One word is empty: insert or delete everything that's left
  if (a.length === 0) {
    return b.length;
  }

  if (b.length === 0) {
    return a.length;
  }

  const shorterA = a.slice(0, -1);
  const shorterB = b.slice(0, -1);

  if (a[a.length - 1] === b[b.length - 1]) {
    return editDistanceBrute(shorterA, shorterB);
  }

  const remove = editDistanceBrute(shorterA, b);
  const insert = editDistanceBrute(a, shorterB);
  const replace = editDistanceBrute(shorterA, shorterB);

  return 1 + Math.min(remove, insert, replace);
}

// ---------------------------------------------------------------
// WAY 2 · 2D table (write this one)
// time: O(n * m)   space: O(n * m)
// ---------------------------------------------------------------
function editDistance(a, b) {
  // table[i][j] = steps from the first i letters of a to the first j letters of b
  const table = [];

  for (let i = 0; i <= a.length; i++) {
    const row = new Array(b.length + 1).fill(0);
    row[0] = i; // to reach "", delete i letters
    table.push(row);
  }

  for (let j = 0; j <= b.length; j++) {
    table[0][j] = j; // from "", insert j letters
  }

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      if (a[i - 1] === b[j - 1]) {
        table[i][j] = table[i - 1][j - 1]; // free
        continue;
      }

      const remove = table[i - 1][j];
      const insert = table[i][j - 1];
      const replace = table[i - 1][j - 1];
      table[i][j] = 1 + Math.min(remove, insert, replace);
    }
    //> letterOfA: a[i - 1], row: table[i]
  }

  return table[a.length][b.length];
}

// DRY RUN of editDistance   (your own input: npm run dry 72 ...)
//   input: "horse", "ros"
//
//   letterOfA | row
//   ----------|-------------
//   h         | [1, 1, 2, 3]
//   o         | [2, 2, 1, 2]
//   r         | [3, 2, 2, 2]
//   s         | [4, 3, 3, 2]
//   e         | [5, 4, 4, 3]
//
//   answer: 3

// ---------------------------------------------------------------
// WAY 3 · One row
// time: O(n * m)   space: O(m)
// ---------------------------------------------------------------
// Each row only reads the row above it, so keep just that one.
function editDistanceRow(a, b) {
  let above = [];

  for (let j = 0; j <= b.length; j++) {
    above.push(j);
  }

  for (let i = 1; i <= a.length; i++) {
    const row = [i];

    for (let j = 1; j <= b.length; j++) {
      if (a[i - 1] === b[j - 1]) {
        row.push(above[j - 1]);
      } else {
        row.push(1 + Math.min(above[j], row[j - 1], above[j - 1]));
      }
    }

    above = row;
  }

  return above[b.length];
}

// COMPARE
//   way         time           space      right when
//   Recursion   O(3^(n + m))   O(n + m)   say it first
//   2D table    O(n * m)       O(n * m)   the default answer
//   One row     O(n * m)       O(m)       long words
//
// REMEMBER
//   Two strings -> table[i][j] over prefixes. Decide by comparing the last letters.

module.exports = { editDistanceBrute, editDistance, editDistanceRow };
