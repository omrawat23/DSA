// Merge Two Sorted Arrays (Easy)
//
// 1. IN PLAIN WORDS
//   Both lists are sorted. Join them into one sorted list.
//
// 2. EXAMPLES
//   [1, 3, 5], [2, 4]  -> [1, 2, 3, 4, 5]
//   [], [1]            -> [1]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Joining and sorting again throws away the fact that both are sorted already.
//
// 4. THE PROPERTY
//   The smallest number left is always at the front of one of the lists.
//   One comparison picks it.
//
// FROM YOUR NOTION
//   your first version only glued the lists together, so [1, 3] and [2] gave [1, 3, 2].
//   Your third version (way 2) is the right one.

// ---------------------------------------------------------------
// WAY 1 · Join and sort
// time: O((n + m) log(n + m))   space: O(n + m)
// ---------------------------------------------------------------
function mergeSortedBrute(a, b) {
  const all = [...a, ...b];
  all.sort((x, y) => x - y);

  return all;
}

// ---------------------------------------------------------------
// WAY 2 · Two pointers (write this one)
// time: O(n + m)   space: O(n + m)
// ---------------------------------------------------------------
function mergeSorted(a, b) {
  const merged = [];
  let i = 0;
  let j = 0;

  // Step 1: while both have something, take the smaller front
  while (i < a.length && j < b.length) {
    //> aFront: a[i], bFront: b[j], merged
    if (a[i] <= b[j]) {
      merged.push(a[i]);
      i++;
    } else {
      merged.push(b[j]);
      j++;
    }
  }

  // Step 2: one list is empty. The rest of the other is already in order
  while (i < a.length) {
    merged.push(a[i]);
    i++;
  }

  while (j < b.length) {
    merged.push(b[j]);
    j++;
  }

  return merged;
}

// DRY RUN of mergeSorted   (your own input: npm run dry merge-sorted-arrays ...)
//   input: [1,3,5], [2,4]
//
//   aFront | bFront | merged
//   -------|--------|----------
//   1      | 2      | []
//   3      | 2      | [1]
//   3      | 4      | [1, 2]
//   5      | 4      | [1, 2, 3]
//
//   answer: [1, 2, 3, 4, 5]

// COMPARE
//   way             time                    space      right when
//   Join and sort   O((n + m) log(n + m))   O(n + m)   everyday code
//   Two pointers    O(n + m)                O(n + m)   the default answer, and the heart of merge sort
//
// FOLLOW-UPS
//   Merge into the first array in place (LC 88)? Fill it from the BACK, largest first.
//
// REMEMBER
//   Compare the two fronts, take the smaller, then add the leftovers.

module.exports = { mergeSortedBrute, mergeSorted };
