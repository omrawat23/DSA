// LeetCode 134 · Gas Station (Medium)
// https://leetcode.com/problems/gas-station/
//
// 1. IN PLAIN WORDS
//   Stations stand in a circle. gas[i] is what you get at station i, cost[i] what the drive to the next
//   one needs. From which station can you drive the full circle? -1 if none. The answer is unique.
//
// 2. EXAMPLES
//   gas [1, 2, 3, 4, 5], cost [3, 4, 5, 1, 2]  -> 3
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying the full circle from every station.
//
// 4. THE PROPERTY
//   If you start at a and run dry before b, no station between them works either: you'd arrive there
//   with less than you had. So jump to b directly. And if the total gas covers the total cost, a
//   solution must exist.

// ---------------------------------------------------------------
// WAY 1 · Every start
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function gasStationBrute(gas, cost) {
  const n = gas.length;

  for (let start = 0; start < n; start++) {
    let tank = 0;
    let steps = 0;

    while (steps < n) {
      const station = (start + steps) % n;
      tank += gas[station] - cost[station];

      if (tank < 0) {
        break;
      }

      steps++;
    }

    if (steps === n) {
      return start;
    }
  }

  return -1;
}

// ---------------------------------------------------------------
// WAY 2 · One pass (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function canCompleteCircuit(gas, cost) {
  let total = 0; // over all stations
  let tank = 0; // since the current start
  let start = 0;

  for (let i = 0; i < gas.length; i++) {
    const gain = gas[i] - cost[i];
    total += gain;
    tank += gain;

    // Dry: neither this start nor anything up to i can work
    if (tank < 0) {
      start = i + 1;
      tank = 0;
    }
    //> i, gain, tank, start, total
  }

  if (total < 0) {
    return -1;
  }

  return start;
}

// DRY RUN of canCompleteCircuit   (your own input: npm run dry 134 ...)
//   input: [1,2,3,4,5], [3,4,5,1,2]
//
//   i | gain | tank | start | total
//   --|------|------|-------|------
//   0 | -2   | 0    | 1     | -2
//   1 | -2   | 0    | 2     | -4
//   2 | -2   | 0    | 3     | -6
//   3 | 3    | 3    | 3     | -3
//   4 | 3    | 6    | 3     | 0
//
//   answer: 3

// COMPARE
//   way           time     space   right when
//   Every start   O(n^2)   O(1)    say it first
//   One pass      O(n)     O(1)    the default answer
//
// REMEMBER
//   A failed start rules out everything it passed. Kadane uses the same idea.

module.exports = { gasStationBrute, canCompleteCircuit };
