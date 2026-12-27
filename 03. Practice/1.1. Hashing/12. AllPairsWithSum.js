// All Pairs With a Given Sum (Easy)
//
// 1. IN PLAIN WORDS
//   Like Two Sum, but return EVERY pair of positions [i, j] with i < j that adds up to target.
//
// 2. EXAMPLES
//   [1, 2, 7, 8, 1, 9], 9  -> [0, 3], [1, 2], [3, 4]
//   [1, 1, 8], 9           -> [0, 2], [1, 2]   the same value at two positions gives two pairs
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each number, scan the rest for its partner.
//
// 4. THE PROPERTY
//   "Where have I seen my partner?" is a lookup, but there can be SEVERAL places.
//   So store a list of positions for each value.
//
// FROM YOUR NOTION
//   your version kept only the LAST index per value (obj[arr[i]] = i), so
//   [1, 1, 8] with target 9 found one pair instead of two. Way 2 fixes that.

// ---------------------------------------------------------------
// WAY 1 · Every pair
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function allPairsBrute(nums, target) {
  const pairs = [];

  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        pairs.push([i, j]);
      }
    }
  }

  return pairs;
}

// ---------------------------------------------------------------
// WAY 2 · Map of positions (write this one)
// time: O(n + pairs)   space: O(n)
// ---------------------------------------------------------------
function allPairs(nums, target) {
  const pairs = [];
  const positions = new Map(); // value -> every index where it was seen

  for (let j = 0; j < nums.length; j++) {
    // Step 1: every earlier copy of the partner makes a pair with me
    const need = target - nums[j];
    const partners = positions.get(need) || [];
    //> j, num: nums[j], need, partners, positions

    for (const i of partners) {
      pairs.push([i, j]);
    }

    // Step 2: add my own position to my value's list
    if (!positions.has(nums[j])) {
      positions.set(nums[j], []);
    }

    positions.get(nums[j]).push(j);
  }

  return pairs;
}

// DRY RUN of allPairs   (your own input: npm run dry all-pairs ...)
//   input: [1,2,7,8,1,9], 9
//
//   j | num | need | partners | positions
//   --|-----|------|----------|--------------------------------
//   0 | 1   | 8    | []       | {}
//   1 | 2   | 7    | []       | {1→[0]}
//   2 | 7   | 2    | [1]      | {1→[0], 2→[1]}
//   3 | 8   | 1    | [0]      | {1→[0], 2→[1], 7→[2]}
//   4 | 1   | 8    | [3]      | {1→[0], 2→[1], 7→[2], 8→[3]}
//   5 | 9   | 0    | []       | {1→[0, 4], 2→[1], 7→[2], 8→[3]}
//
//   answer: [[1, 2], [0, 3], [3, 4]]

// COMPARE
//   way                time           space   right when
//   Every pair         O(n^2)         O(1)    small lists
//   Map of positions   O(n + pairs)   O(n)    the default answer
//
// REMEMBER
//   One answer -> store one index. All answers -> store a list of indexes.

module.exports = { allPairsBrute, allPairs };
