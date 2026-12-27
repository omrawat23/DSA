// LeetCode 1899 · Merge Triplets to Form Target (Medium)
// https://leetcode.com/problems/merge-triplets-to-form-target-triplet/
//
// 1. IN PLAIN WORDS
//   Merging two triplets keeps the larger number at each of the three places. Can some merges give
//   exactly the target?
//
// 2. EXAMPLES
//   [[2, 5, 3], [1, 8, 4], [1, 7, 5]], [2, 7, 5]  -> true
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every group of triplets: 2^n.
//
// 4. THE PROPERTY
//   Numbers never shrink. A triplet with ANY number above the target is poison. All the others are
//   harmless, so use all of them and look whether each place reaches its target.

// ---------------------------------------------------------------
// WAY 1 · Every group
// time: O(n * 2^n)   space: O(1)
// ---------------------------------------------------------------
function tripletsBrute(triplets, target) {
  for (let mask = 1; mask < 2 ** triplets.length; mask++) {
    const merged = [0, 0, 0];

    for (let i = 0; i < triplets.length; i++) {
      if ((mask & (1 << i)) !== 0) {
        for (let place = 0; place < 3; place++) {
          merged[place] = Math.max(merged[place], triplets[i][place]);
        }
      }
    }

    if (merged.join() === target.join()) {
      return true;
    }
  }

  return false;
}

// ---------------------------------------------------------------
// WAY 2 · Skip the poison (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function mergeTriplets(triplets, target) {
  const reached = [false, false, false];

  for (const triplet of triplets) {
    const isPoison = triplet.some((value, place) => value > target[place]);

    if (!isPoison) {
      for (let place = 0; place < 3; place++) {
        if (triplet[place] === target[place]) {
          reached[place] = true;
        }
      }
    }
    //> triplet, isPoison, reached
  }

  return reached.every((isReached) => isReached);
}

// DRY RUN of mergeTriplets   (your own input: npm run dry 1899 ...)
//   input: [[2,5,3],[1,8,4],[1,7,5]], [2,7,5]
//
//   triplet   | isPoison | reached
//   ----------|----------|---------------------
//   [2, 5, 3] | false    | [true, false, false]
//   [1, 8, 4] | true     | [true, false, false]
//   [1, 7, 5] | false    | [true, true, true]
//
//   answer: true

// COMPARE
//   way               time         space   right when
//   Every group       O(n * 2^n)   O(1)    say it first
//   Skip the poison   O(n)         O(1)    the default answer
//
// REMEMBER
//   If using something can't hurt, use it always. Then nothing is left to decide.

module.exports = { tripletsBrute, mergeTriplets };
