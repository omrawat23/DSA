// LeetCode 136 · Single Number (Easy)
// https://leetcode.com/problems/single-number/
//
// 1. IN PLAIN WORDS
//   Every number appears twice, except one. Find it with O(1) memory.
//
// 2. EXAMPLES
//   [4, 1, 2, 1, 2]  -> 4
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Searching for the partner of each number.
//
// 4. THE PROPERTY
//   XOR (^) compares bits: equal bits give 0. So x ^ x = 0 and x ^ 0 = x, in any order. All the pairs
//   cancel out.

// ---------------------------------------------------------------
// WAY 1 · Search for the partner
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function singleBrute(nums) {
  for (let i = 0; i < nums.length; i++) {
    const partner = nums.findIndex((num, j) => j !== i && num === nums[i]);

    if (partner === -1) {
      return nums[i];
    }
  }
}

// ---------------------------------------------------------------
// WAY 2 · Set
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function singleSet(nums) {
  const waiting = new Set();

  for (const num of nums) {
    if (waiting.has(num)) {
      waiting.delete(num); // the partner arrived
    } else {
      waiting.add(num);
    }
  }

  return [...waiting][0];
}

// ---------------------------------------------------------------
// WAY 3 · XOR (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function singleNumber(nums) {
  let result = 0;

  for (const num of nums) {
    result = result ^ num;
    //> num, result, bits: result.toString(2)
  }

  return result;
}

// DRY RUN of singleNumber   (your own input: npm run dry 136 ...)
//   input: [4,1,2,1,2]
//
//   num | result | bits
//   ----|--------|-----
//   4   | 4      | 100
//   1   | 5      | 101
//   2   | 7      | 111
//   1   | 6      | 110
//   2   | 4      | 100
//
//   answer: 4

// COMPARE
//   way                      time     space   right when
//   Search for the partner   O(n^2)   O(1)    say it first
//   Set                      O(n)     O(n)    clearest
//   XOR                      O(n)     O(1)    the default answer
//
// REMEMBER
//   Pairs cancel out -> XOR.

module.exports = { singleBrute, singleSet, singleNumber };
