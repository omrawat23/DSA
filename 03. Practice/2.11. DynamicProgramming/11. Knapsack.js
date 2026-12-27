// Knapsack Problem (Hard)
// On your AlgoExpert list: number 52
//
// 1. IN PLAIN WORDS
//   Items are [value, weight]. The bag holds a limited weight. Each item can be taken once.
//   What's the highest total value?
//
// 2. EXAMPLES
//   [[1, 2], [4, 3], [5, 6], [6, 7]], 10  -> 10   4 and 6, weighing 3 + 7
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Take or skip each item: 2^n. "These items left, this much room left" comes back often.
//
// 4. THE PROPERTY
//   That pair IS the state. best(items, room) = the better of skipping the item, or taking it
//   and filling the room that's left.

// ---------------------------------------------------------------
// WAY 1 · Take or skip
// time: O(2^n)   space: O(n)
// ---------------------------------------------------------------
function knapsackBrute(items, capacity, index = 0) {
  if (index === items.length) {
    return 0;
  }

  const [value, weight] = items[index];
  let best = knapsackBrute(items, capacity, index + 1); // skip

  if (weight <= capacity) {
    const take = value + knapsackBrute(items, capacity - weight, index + 1);
    best = Math.max(best, take);
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · 2D table (write this one)
// time: O(n * capacity)   space: O(n * capacity)
// ---------------------------------------------------------------
function knapsack(items, capacity) {
  // table[i][room] = best value using the first i items
  const table = [new Array(capacity + 1).fill(0)];

  for (let i = 1; i <= items.length; i++) {
    const [value, weight] = items[i - 1];
    const row = [];

    for (let room = 0; room <= capacity; room++) {
      let best = table[i - 1][room]; // skip

      if (weight <= room) {
        const take = value + table[i - 1][room - weight];
        best = Math.max(best, take);
      }

      row.push(best);
    }

    table.push(row);
    //> item: items[i - 1], row
  }

  return table[items.length][capacity];
}

// DRY RUN of knapsack   (your own input: npm run dry knapsack ...)
//   input: [[1,2],[4,3],[5,6]], 9
//
//   item   | row
//   -------|-------------------------------
//   [1, 2] | [0, 0, 1, 1, 1, 1, 1, 1, 1, 1]
//   [4, 3] | [0, 0, 1, 4, 4, 5, 5, 5, 5, 5]
//   [5, 6] | [0, 0, 1, 4, 4, 5, 5, 5, 6, 9]
//
//   answer: 9

// ---------------------------------------------------------------
// WAY 3 · One row, right to left
// time: O(n * capacity)   space: O(capacity)
// ---------------------------------------------------------------
function knapsackRow(items, capacity) {
  const best = new Array(capacity + 1).fill(0);

  for (const [value, weight] of items) {
    // Right to left, so best[room - weight] still belongs to the PREVIOUS items.
    // Left to right would allow taking the same item twice
    for (let room = capacity; room >= weight; room--) {
      best[room] = Math.max(best[room], value + best[room - weight]);
    }
  }

  return best[capacity];
}

// COMPARE
//   way                      time              space             right when
//   Take or skip             O(2^n)            O(n)              say it first
//   2D table                 O(n * capacity)   O(n * capacity)   the default answer; shows which items
//   One row, right to left   O(n * capacity)   O(capacity)       less memory
//
// REMEMBER
//   Each item once -> go right to left. Unlimited use (coins) -> go left to right.

module.exports = { knapsackBrute, knapsack, knapsackRow };
