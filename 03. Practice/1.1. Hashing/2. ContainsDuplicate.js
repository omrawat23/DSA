// LeetCode 217 · Contains Duplicate (Easy)
// https://leetcode.com/problems/contains-duplicate/
//
// 1. IN PLAIN WORDS
//   Does any value appear at least twice? Return true or false.
//   Traps: you don't need to say which value or where. Empty list -> false.
//
// 2. EXAMPLES
//   [1, 2, 3, 1]  -> true    1 appears twice
//   [1, 2, 3, 4]  -> false
//   []            -> false   nothing to repeat
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Compare every number with every later number.
//   The inner loop only answers: "does this value show up again?"
//
// 4. THE PROPERTY
//   Turn around and look back: "have I seen this value already?"
//   Yes/no, with no index or count needed, so a Set is enough.

// ---------------------------------------------------------------
// WAY 1 · Compare every pair                  O(n^2) time, O(1) space
// ---------------------------------------------------------------
function containsDuplicateBrute(nums) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) {
        return true;
      }
    }
  }

  return false;
}

// ---------------------------------------------------------------
// WAY 2 · Sort, compare neighbours       O(n log n) time, O(n) space
// ---------------------------------------------------------------
// After sorting, equal values sit side by side, so one neighbour check is enough.
function containsDuplicateSort(nums) {
  // Step 1: copy, so the caller's array isn't reordered
  const sorted = [...nums];
  sorted.sort((a, b) => a - b);

  // Step 2: start at 1, because each value looks one step back
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) {
      return true;
    }
  }

  return false;
}

// ---------------------------------------------------------------
// WAY 3 · Compare sizes                        O(n) time, O(n) space
// ---------------------------------------------------------------
// A Set drops repeats. If it came out smaller, something was dropped.
function containsDuplicateSize(nums) {
  const unique = new Set(nums);

  return unique.size < nums.length;
}

// ---------------------------------------------------------------
// WAY 4 · Set with early exit (write this one)  O(n) time, O(n) space
// ---------------------------------------------------------------
// Same cost as way 3 at worst, but it stops at the first repeat.
function containsDuplicate(nums) {
  // Step 1: a memory of the values already passed
  const seen = new Set();

  for (const num of nums) {
    //> num, seenBefore: seen, repeat: seen.has(num)
    // Step 2: ask first
    if (seen.has(num)) {
      return true;
    }

    // Step 3: then store
    seen.add(num);
  }

  // Step 4: we reached the end without a repeat
  return false;
}

// DRY RUN of containsDuplicate   (your own input: npm run dry 217 ...)
//   input: [1,2,3,1]
//
//   num | seenBefore | repeat
//   ----|------------|-------
//   1   | {}         | false
//   2   | {1}        | false
//   3   | {1, 2}     | false
//   1   | {1, 2, 3}  | true
//
//   answer: true

// COMPARE
//   way          time         space   right when
//   every pair   O(n^2)       O(1)    tiny input
//   sort         O(n log n)   O(n)*   memory is tight and you may reorder (*O(log n) or so in place)
//   Set size     O(n)         O(n)    shortest to write, always reads everything
//   Set + exit   O(n)         O(n)    the default answer
//
// FOLLOW-UPS
//   Within distance k (LC 219)?  Store value -> last index and compare the gap.
//   How many times?              Set becomes a Map of counts.
//   JS trap: a Set compares objects by reference, so it can't spot two equal-looking arrays.
//
// REMEMBER
//   Need only yes/no -> Set. Need an index or count -> Map.
//   brute force -> re-scanning for a repeat -> "seen it?" -> Set

module.exports = {
  containsDuplicateBrute,
  containsDuplicateSort,
  containsDuplicateSize,
  containsDuplicate,
};
