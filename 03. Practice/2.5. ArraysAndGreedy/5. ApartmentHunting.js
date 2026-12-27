// Apartment Hunting (Hard)
// On your AlgoExpert list: number 72
//
// 1. IN PLAIN WORDS
//   Each block says which buildings it has. Choose the block where the FARTHEST building you
//   need is as close as possible. Return the first best index.
//
// 2. EXAMPLES
//   blocks: 0 school | 1 gym | 2 gym, school | 3 school | 4 school, store   need: gym, school, store
//   The answer is 3: the gym is 1 away, the school 0, the store 1. The farthest is 1.
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each block and each building, walk outwards to find the nearest one.
//
// 4. THE PROPERTY
//   "Distance to the nearest gym" for one block is almost the same as for the next block:
//   nearest from the left, or nearest from the right. Two sweeps give every distance.

// ---------------------------------------------------------------
// WAY 1 · Search from each block
// time: O(blocks^2 * needs)   space: O(1)
// ---------------------------------------------------------------
function apartmentBrute(blocks, needs) {
  let bestIndex = 0;
  let bestFarthest = Infinity;

  for (let home = 0; home < blocks.length; home++) {
    let farthest = 0;

    for (const need of needs) {
      let nearest = Infinity;

      for (let i = 0; i < blocks.length; i++) {
        if (blocks[i].includes(need)) {
          nearest = Math.min(nearest, Math.abs(i - home));
        }
      }

      farthest = Math.max(farthest, nearest);
    }

    if (farthest < bestFarthest) {
      bestFarthest = farthest;
      bestIndex = home;
    }
  }

  return bestIndex;
}

// ---------------------------------------------------------------
// WAY 2 · Precompute with two sweeps (write this one)
// time: O(blocks * needs)   space: O(blocks)
// ---------------------------------------------------------------
function distancesTo(blocks, need) {
  const distance = new Array(blocks.length).fill(Infinity);
  let last = -Infinity; // where this building was last seen

  // Nearest one on the left
  for (let i = 0; i < blocks.length; i++) {
    if (blocks[i].includes(need)) {
      last = i;
    }

    distance[i] = i - last;
  }

  // Nearest one on the right, if it's closer
  last = Infinity;

  for (let i = blocks.length - 1; i >= 0; i--) {
    if (blocks[i].includes(need)) {
      last = i;
    }

    distance[i] = Math.min(distance[i], last - i);
  }

  return distance;
}

function apartment(blocks, needs) {
  // The farthest needed building for each block, over all needs
  const farthest = new Array(blocks.length).fill(0);

  for (const need of needs) {
    const distance = distancesTo(blocks, need);

    for (let i = 0; i < blocks.length; i++) {
      farthest[i] = Math.max(farthest[i], distance[i]);
    }
    //> need, distance, farthest
  }

  let bestIndex = 0;

  for (let i = 1; i < blocks.length; i++) {
    if (farthest[i] < farthest[bestIndex]) {
      bestIndex = i;
    }
  }

  return bestIndex;
}

// DRY RUN of apartment   (your own input: npm run dry apartment-hunting ...)
//   input: [["school"],["gym"],["gym","school"],["school"],["school","store"]], ["gym","school","store"]
//
//   need   | distance        | farthest
//   -------|-----------------|----------------
//   gym    | [1, 0, 0, 1, 2] | [1, 0, 0, 1, 2]
//   school | [0, 1, 0, 0, 0] | [1, 1, 0, 1, 2]
//   store  | [4, 3, 2, 1, 0] | [4, 3, 2, 1, 2]
//
//   answer: 3

// COMPARE
//   way                          time                  space       right when
//   Search from each block       O(blocks^2 * needs)   O(1)        say it first
//   Precompute with two sweeps   O(blocks * needs)     O(blocks)   the default answer
//
// REMEMBER
//   "Nearest X for every position" -> one sweep from each side.

module.exports = { apartmentBrute, apartment };
