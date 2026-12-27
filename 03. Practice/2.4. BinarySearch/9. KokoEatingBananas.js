// LeetCode 875 · Koko Eating Bananas (Medium)
// https://leetcode.com/problems/koko-eating-bananas/
//
// 1. IN PLAIN WORDS
//   Koko eats at most "speed" bananas per hour, from one pile per hour. What's the lowest speed that
//   finishes all piles within the given hours?
//
// 2. EXAMPLES
//   [3, 6, 7, 11], 8 hours     -> 4
//   [30, 11, 23, 4, 20], 5     -> 30
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying speed 1, 2, 3... up to the largest pile.
//
// 4. THE PROPERTY
//   Too slow stays too slow, fast enough stays fast enough: F F F T T T. Binary search the first T.

// ---------------------------------------------------------------
// Helpers (used by several ways)
// ---------------------------------------------------------------
function hoursNeeded(piles, speed) {
  let hours = 0;

  for (const pile of piles) {
    hours += Math.ceil(pile / speed); // the rest of an hour is lost
  }

  return hours;
}

// ---------------------------------------------------------------
// WAY 1 · Try every speed
// time: O(n * max)   space: O(1)
// ---------------------------------------------------------------
function kokoBrute(piles, hours) {
  let speed = 1;

  while (hoursNeeded(piles, speed) > hours) {
    speed++;
  }

  return speed;
}

// ---------------------------------------------------------------
// WAY 2 · Binary search the speed (write this one)
// time: O(n log max)   space: O(1)
// ---------------------------------------------------------------
function minEatingSpeed(piles, hours) {
  let low = 1;
  let high = Math.max(...piles); // faster than this doesn't help

  while (low < high) {
    const speed = Math.floor((low + high) / 2);
    const needed = hoursNeeded(piles, speed);
    //> low, high, speed, needed, fastEnough: needed <= hours

    if (needed <= hours) {
      high = speed; // works, try slower
    } else {
      low = speed + 1;
    }
  }

  return low;
}

// DRY RUN of minEatingSpeed   (your own input: npm run dry 875 ...)
//   input: [3,6,7,11], 8
//
//   low | high | speed | needed | fastEnough
//   ----|------|-------|--------|-----------
//   1   | 11   | 6     | 6      | true
//   1   | 6    | 3     | 10     | false
//   4   | 6    | 5     | 8      | true
//   4   | 5    | 4     | 8      | true
//
//   answer: 4

// COMPARE
//   way                       time           space   right when
//   Try every speed           O(n * max)     O(1)    say it first
//   Binary search the speed   O(n log max)   O(1)    the default answer
//
// REMEMBER
//   The same problem as Smallest Divisor (LC 1283) in different clothes.

module.exports = { kokoBrute, minEatingSpeed };
