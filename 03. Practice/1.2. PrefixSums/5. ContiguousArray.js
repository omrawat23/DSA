// LeetCode 525 · Contiguous Array (Medium)
// https://leetcode.com/problems/contiguous-array/
//
// 1. IN PLAIN WORDS
//   The array holds only 0s and 1s. Find the LENGTH of the longest contiguous
//   stretch with as many 0s as 1s.
//   Traps: length, not the stretch. None -> 0.
//
// 2. EXAMPLES
//   [0, 1]                 -> 2
//   [0, 1, 0]              -> 2   either pair
//   [0, 0, 1, 0, 0, 0, 1, 1]  -> 6   indexes 2 to 7
//   [0, 0]                 -> 0
//
// 3. WHY THE FIRST IDEA IS SLOW
//   From every start, extend and keep counting 0s and 1s.
//   For a fixed end we search all starts, only to answer:
//   "what is the EARLIEST start that balances?"
//
// 4. THE PROPERTY
//   Score a 1 as +1 and a 0 as -1. Equal counts now means "the stretch sums to 0".
//   A stretch sums to 0 when the running score is the same before and after it.
//   So ask: "where did I FIRST see this score?" -> Map of score -> first index.

// ---------------------------------------------------------------
// WAY 1 · Every start, count as you extend    O(n^2) time, O(1) space
// ---------------------------------------------------------------
function findMaxLengthBrute(nums) {
  let best = 0;

  for (let start = 0; start < nums.length; start++) {
    let zeros = 0;
    let ones = 0;

    for (let end = start; end < nums.length; end++) {
      if (nums[end] === 0) {
        zeros++;
      } else {
        ones++;
      }

      if (zeros === ones) {
        const length = end - start + 1;
        best = Math.max(best, length);
      }
    }
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Score + Map (write this one)          O(n) time, O(n) space
// ---------------------------------------------------------------
function findMaxLength(nums) {
  // Step 1: score -> the first index where it appeared.
  // Before the array starts the score is 0, and that "index" is -1
  const firstIndex = new Map();
  firstIndex.set(0, -1);

  let score = 0;
  let best = 0;

  for (let i = 0; i < nums.length; i++) {
    // Step 2: 1 goes up, 0 goes down
    if (nums[i] === 1) {
      score++;
    } else {
      score--;
    }
    //> i, num: nums[i], score, firstIndexBefore: firstIndex, bestBefore: best

    if (firstIndex.has(score)) {
      // Step 3: same score as before, so the part in between is balanced
      const length = i - firstIndex.get(score);
      best = Math.max(best, length);
    } else {
      // Step 4: store only the FIRST time. Overwriting would shorten later answers
      firstIndex.set(score, i);
    }
  }

  return best;
}

// DRY RUN of findMaxLength   (your own input: npm run dry 525 ...)
//   input: [0,0,1,0,0,0,1,1]
//
//   i | num | score | firstIndexBefore               | bestBefore
//   --|-----|-------|--------------------------------|-----------
//   0 | 0   | -1    | {0→-1}                         | 0
//   1 | 0   | -2    | {0→-1, -1→0}                   | 0
//   2 | 1   | -1    | {0→-1, -1→0, -2→1}             | 0
//   3 | 0   | -2    | {0→-1, -1→0, -2→1}             | 2
//   4 | 0   | -3    | {0→-1, -1→0, -2→1}             | 2
//   5 | 0   | -4    | {0→-1, -1→0, -2→1, -3→4}       | 2
//   6 | 1   | -3    | {0→-1, -1→0, -2→1, -3→4, -4→5} | 2
//   7 | 1   | -2    | {0→-1, -1→0, -2→1, -3→4, -4→5} | 2
//
//   answer: 6

// ---------------------------------------------------------------
// WAY 3 · Score + plain array                   O(n) time, O(n) space
// ---------------------------------------------------------------
// The score always stays between -n and n, so it can be an array index after
// adding n. Same idea as way 2 with cheaper lookups.
function findMaxLengthArray(nums) {
  const n = nums.length;
  const NOT_SEEN = -2; // -1 is a real answer here, so use something else
  const firstIndex = new Array(2 * n + 1).fill(NOT_SEEN);

  firstIndex[n] = -1; // score 0 sits in the middle

  let score = 0;
  let best = 0;

  for (let i = 0; i < n; i++) {
    if (nums[i] === 1) {
      score++;
    } else {
      score--;
    }

    const slot = score + n;

    if (firstIndex[slot] === NOT_SEEN) {
      firstIndex[slot] = i;
    } else {
      const length = i - firstIndex[slot];
      best = Math.max(best, length);
    }
  }

  return best;
}

// COMPARE
//   way            time     space   right when
//   every start    O(n^2)   O(1)    small n
//   score + Map    O(n)     O(n)    the default answer
//   score + array  O(n)     O(n)    you want speed; scores have a known range
//
// FOLLOW-UPS
//   How many balanced stretches?   Store counts instead of first indexes (LC 560 with k = 0).
//   Why not a sliding window?      An unbalanced window may need to grow OR shrink. No clear rule.
//
// REMEMBER
//   "Equal amounts of A and B" -> score them +1 and -1, then look for sum 0.
//   Counting stretches -> store counts. Longest stretch -> store the FIRST index.
//   brute force -> trying every start -> same score = balanced between -> first-index Map

module.exports = { findMaxLengthBrute, findMaxLength, findMaxLengthArray };
