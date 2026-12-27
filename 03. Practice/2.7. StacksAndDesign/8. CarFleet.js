// LeetCode 853 · Car Fleet (Medium)
// https://leetcode.com/problems/car-fleet/
//
// 1. IN PLAIN WORDS
//   Cars drive to a target at their own speeds. Nobody can overtake: a faster car that catches up
//   stays behind and they form one fleet. How many fleets arrive?
//
// 2. EXAMPLES
//   target 12, positions [10, 8, 0, 5, 3], speeds [2, 4, 1, 1, 3]  -> 3
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Simulating the drive needs tiny time steps and rounding.
//
// 4. THE PROPERTY
//   Only the arrival time matters. Look at cars from the front to the back: a car that would arrive
//   no later than the fleet ahead catches it. A slower one starts a new fleet.

// ---------------------------------------------------------------
// WAY 1 · Compare with every car ahead
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function carFleetBrute(target, positions, speeds) {
  let fleets = 0;

  for (let i = 0; i < positions.length; i++) {
    const myTime = (target - positions[i]) / speeds[i];
    let leads = true;

    for (let j = 0; j < positions.length; j++) {
      const otherTime = (target - positions[j]) / speeds[j];

      // Someone ahead of me needs at least as long: I end up in their fleet
      if (positions[j] > positions[i] && otherTime >= myTime) {
        leads = false;
      }
    }

    if (leads) {
      fleets++;
    }
  }

  return fleets;
}

// ---------------------------------------------------------------
// WAY 2 · Sort, front to back (write this one)
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function carFleet(target, positions, speeds) {
  // Step 1: cars closest to the target first
  const cars = [];

  for (let i = 0; i < positions.length; i++) {
    cars.push({ position: positions[i], time: (target - positions[i]) / speeds[i] });
  }

  cars.sort((a, b) => b.position - a.position);

  // Step 2: only a slower arrival starts a new fleet
  let fleets = 0;
  let fleetTime = 0; // arrival time of the fleet right ahead

  for (const car of cars) {
    if (car.time > fleetTime) {
      fleets++;
      fleetTime = car.time;
    }
    //> position: car.position, time: car.time, fleetTime, fleets
  }

  return fleets;
}

// DRY RUN of carFleet   (your own input: npm run dry 853 ...)
//   input: 12, [10,8,0,5,3], [2,4,1,1,3]
//
//   position | time | fleetTime | fleets
//   ---------|------|-----------|-------
//   10       | 1    | 1         | 1
//   8        | 1    | 1         | 1
//   5        | 7    | 7         | 2
//   3        | 3    | 7         | 2
//   0        | 12   | 12        | 3
//
//   answer: 3

// COMPARE
//   way                            time         space   right when
//   Compare with every car ahead   O(n^2)       O(1)    say it first
//   Sort, front to back            O(n log n)   O(n)    the default answer
//
// REMEMBER
//   Often solved with a stack, but only its top is ever read, so one variable is enough.

module.exports = { carFleetBrute, carFleet };
