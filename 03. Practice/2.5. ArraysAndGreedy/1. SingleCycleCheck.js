// Single Cycle Check (Medium)
// On your AlgoExpert list: number 27
//
// 1. IN PLAIN WORDS
//   Each number says how far to jump (negative = left). The array is a circle. Starting at 0,
//   do the jumps visit every index exactly once and end back at 0?
//
// 2. EXAMPLES
//   [2, 3, 1, -4, -4, 2]  -> true
//   [2, 2, 2]             -> true    0, 2, 1, 0
//   [1, -1, 5]            -> false   0 and 1 bounce forever
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Remembering each visited index in a Set costs O(n) memory.
//
// 4. THE PROPERTY
//   Make exactly n jumps. If we're back at 0 too early, the cycle is too short. If we aren't
//   at 0 after n jumps, we're stuck in some other loop.

// ---------------------------------------------------------------
// WAY 1 · Remember visited indexes
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function singleCycleSet(nums) {
  const n = nums.length;
  const visited = new Set();
  let index = 0;

  while (!visited.has(index)) {
    visited.add(index);
    index = (((index + nums[index]) % n) + n) % n;
  }

  // We stopped at a repeat. It must be the start, after seeing everything
  return index === 0 && visited.size === n;
}

// ---------------------------------------------------------------
// WAY 2 · Count the jumps (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function singleCycle(nums) {
  const n = nums.length;
  let index = 0;

  for (let jumps = 0; jumps < n; jumps++) {
    // Back at the start before visiting everyone?
    if (jumps > 0 && index === 0) {
      return false;
    }

    // % can be negative in JS, so add n and take % again
    const landed = (index + nums[index]) % n;
    const next = (landed + n) % n;
    //> jumps, index, jump: nums[index], next
    index = next;
  }

  return index === 0;
}

// DRY RUN of singleCycle   (your own input: npm run dry single-cycle ...)
//   input: [2,3,1,-4,-4,2]
//
//   jumps | index | jump | next
//   ------|-------|------|-----
//   0     | 0     | 2    | 2
//   1     | 2     | 1    | 3
//   2     | 3     | -4   | 5
//   3     | 5     | 2    | 1
//   4     | 1     | 3    | 4
//   5     | 4     | -4   | 0
//
//   answer: true

// COMPARE
//   way                        time   space   right when
//   Remember visited indexes   O(n)   O(n)    clearest
//   Count the jumps            O(n)   O(1)    the default answer
//
// REMEMBER
//   Circle -> ((x % n) + n) % n. Knowing how many steps to expect can replace a Set.

module.exports = { singleCycleSet, singleCycle };
