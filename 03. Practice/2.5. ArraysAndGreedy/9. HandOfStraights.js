// LeetCode 846 · Hand of Straights (Medium)
// https://leetcode.com/problems/hand-of-straights/
//
// 1. IN PLAIN WORDS
//   Can all cards be split into groups of the given size, each with numbers in a row, like 3, 4, 5?
//
// 2. EXAMPLES
//   [1, 2, 3, 6, 2, 3, 4, 7, 8], 3  -> true   123, 234, 678
//   [1, 2, 3, 4, 5], 4              -> false
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Searching the list for the next card of each group.
//
// 4. THE PROPERTY
//   The smallest card left has no choice: it must START a group. That forces the next cards as well,
//   so there's nothing to try out. Counts in a Map answer "is there one left?".

// ---------------------------------------------------------------
// WAY 1 · Search and remove
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function straightsBrute(hand, size) {
  const cards = [...hand];
  cards.sort((a, b) => a - b);

  while (cards.length > 0) {
    const first = cards[0];

    for (let card = first; card < first + size; card++) {
      const position = cards.indexOf(card);

      if (position === -1) {
        return false;
      }

      cards.splice(position, 1);
    }
  }

  return true;
}

// ---------------------------------------------------------------
// WAY 2 · Counts, smallest first (write this one)
// time: O(n log n + n * size)   space: O(n)
// ---------------------------------------------------------------
function isStraightHand(hand, size) {
  if (hand.length % size !== 0) {
    return false;
  }

  // Step 1: count the cards
  const count = new Map();

  for (const card of hand) {
    const oldCount = count.get(card) || 0;
    count.set(card, oldCount + 1);
  }

  // Step 2: different cards, smallest first
  const cards = [...count.keys()];
  cards.sort((a, b) => a - b);

  for (const first of cards) {
    const groups = count.get(first); // every copy left must start a group

    if (groups === 0) {
      continue;
    }

    for (let card = first; card < first + size; card++) {
      const left = count.get(card) || 0;

      if (left < groups) {
        return false;
      }

      count.set(card, left - groups);
    }
    //> first, groups, count
  }

  return true;
}

// DRY RUN of isStraightHand   (your own input: npm run dry 846 ...)
//   input: [1,2,3,6,2,3,4,7,8], 3
//
//   first | groups | count
//   ------|--------|------------------------------------
//   1     | 1      | {1→0, 2→1, 3→1, 6→1, 4→1, 7→1, 8→1}
//   2     | 1      | {1→0, 2→0, 3→0, 6→1, 4→0, 7→1, 8→1}
//   6     | 1      | {1→0, 2→0, 3→0, 6→0, 4→0, 7→0, 8→0}
//
//   answer: true

// COMPARE
//   way                      time                    space   right when
//   Search and remove        O(n^2)                  O(n)    say it first
//   Counts, smallest first   O(n log n + n * size)   O(n)    the default answer
//
// REMEMBER
//   Start with the item that has only one option.

module.exports = { straightsBrute, isStraightHand };
