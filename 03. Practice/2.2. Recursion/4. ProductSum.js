// Product Sum (Easy)
// On your AlgoExpert list: number 7
//
// 1. IN PLAIN WORDS
//   Add up a nested array, but multiply each inner array's sum by its depth. The outside has depth 1.
//
// 2. EXAMPLES
//   [5, 2, [7, -1], 3, [6, [-13, 8], 4]]  -> 12
//   That is 5 + 2 + 2 * (7 - 1) + 3 + 2 * (6 + 3 * (-13 + 8) + 4).
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Nothing repeats, every item is read once. The difficulty is knowing the depth.
//
// 4. THE PROPERTY
//   Pass the depth down as an argument. Each level multiplies its own sum on the way back.

// ---------------------------------------------------------------
// WAY 1 · Recursion with a depth argument (write this one)
// time: O(n)   space: O(depth)
// ---------------------------------------------------------------
function productSum(items, depth = 1) {
  let sum = 0;

  for (const item of items) {
    if (Array.isArray(item)) {
      sum += productSum(item, depth + 1);
    } else {
      sum += item;
    }
  }
  //> items, depth, sum, returns: sum * depth

  return sum * depth;
}

// DRY RUN of productSum   (your own input: npm run dry product-sum ...)
//   input: [5,2,[7,-1],3,[6,[-13,8],4]]
//
//   items                                | depth | sum | returns
//   -------------------------------------|-------|-----|--------
//   [7, -1]                              | 2     | 6   | 12
//   [-13, 8]                             | 3     | -5  | -15
//   [6, [-13, 8], 4]                     | 2     | -5  | -10
//   [5, 2, [7, -1], 3, [6, [-13, 8], 4]] | 1     | 12  | 12
//
//   answer: 12

// ---------------------------------------------------------------
// WAY 2 · Stack with multipliers
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
// A number at depth 3 gets multiplied by 3, then 2, then 1. Carry that product along.
function productSumStack(items) {
  const stack = [{ list: items, depth: 1, multiplier: 1 }];
  let total = 0;

  while (stack.length > 0) {
    const level = stack.pop();

    for (const item of level.list) {
      if (Array.isArray(item)) {
        const depth = level.depth + 1;
        stack.push({ list: item, depth: depth, multiplier: level.multiplier * depth });
      } else {
        total += item * level.multiplier;
      }
    }
  }

  return total;
}

// COMPARE
//   way                               time   space      right when
//   Recursion with a depth argument   O(n)   O(depth)   the default answer
//   Stack with multipliers            O(n)   O(n)       no recursion
//
// REMEMBER
//   Information going down -> an argument. Information coming back -> the return value.

module.exports = { productSum, productSumStack };
