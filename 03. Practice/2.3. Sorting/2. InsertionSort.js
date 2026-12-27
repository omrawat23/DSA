// Insertion Sort (Easy)
// On your AlgoExpert list: number 11
//
// 1. IN PLAIN WORDS
//   Sort like a hand of cards: take the next card and slide it into place among the sorted ones.
//
// 2. EXAMPLES
//   [5, 3, 8, 4, 2]  -> [2, 3, 4, 5, 8]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Inserting at the front of a long sorted part moves every card in it.
//
// 4. THE PROPERTY
//   The left part is always sorted, so sliding can stop at the first smaller card.
//   On a nearly sorted list that happens at once, which makes it O(n).
//
// FROM YOUR NOTION
//   the custom sort() on your JS Zindabad page is this algorithm, written with splice (way 1).

// ---------------------------------------------------------------
// WAY 1 · Into a new list with splice
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function insertionSortSplice(nums) {
  const sorted = [];

  for (const num of nums) {
    let position = 0;

    while (position < sorted.length && sorted[position] <= num) {
      position++;
    }

    sorted.splice(position, 0, num);
  }

  return sorted;
}

// ---------------------------------------------------------------
// WAY 2 · In place (write this one)
// time: O(n^2), O(n) if nearly sorted   space: O(1)
// ---------------------------------------------------------------
function insertionSort(nums) {
  for (let i = 1; i < nums.length; i++) {
    // Step 1: pick up the card, which leaves a gap
    const card = nums[i];
    let gap = i;

    // Step 2: slide bigger cards one place to the right
    while (gap > 0 && nums[gap - 1] > card) {
      nums[gap] = nums[gap - 1];
      gap--;
    }

    // Step 3: drop the card into the gap
    nums[gap] = card;
    //> i, card, gap, nums
  }

  return nums;
}

// DRY RUN of insertionSort   (your own input: npm run dry insertion-sort ...)
//   input: [5,3,8,4,2]
//
//   i | card | gap | nums
//   --|------|-----|----------------
//   1 | 3    | 0   | [3, 5, 8, 4, 2]
//   2 | 8    | 2   | [3, 5, 8, 4, 2]
//   3 | 4    | 1   | [3, 4, 5, 8, 2]
//   4 | 2    | 0   | [2, 3, 4, 5, 8]
//
//   answer: [2, 3, 4, 5, 8]

// COMPARE
//   way                           time                            space   right when
//   Into a new list with splice   O(n^2)                          O(n)    easiest to picture
//   In place                      O(n^2), O(n) if nearly sorted   O(1)    small or nearly sorted lists
//
// REMEMBER
//   Best simple sort. Real libraries use it for short pieces.

module.exports = { insertionSortSplice, insertionSort };
