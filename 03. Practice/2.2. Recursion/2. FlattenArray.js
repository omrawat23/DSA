// Flatten a Nested Array (Easy)
//
// 1. IN PLAIN WORDS
//   Turn arrays inside arrays, to any depth, into one flat list in the same order.
//
// 2. EXAMPLES
//   [1, [2, [3, 4], 5], [6, 7]]  -> [1, 2, 3, 4, 5, 6, 7]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Copying a growing result with concat at each step repeats work.
//
// 4. THE PROPERTY
//   An item is either a value, or a smaller copy of the same problem. That's recursion.
//
// FROM YOUR NOTION
//   this covers your two flatten pages and the js interview one. result = result.concat(...)
//   copies the whole result each time; pushing into one shared list doesn't.

// ---------------------------------------------------------------
// WAY 1 · Recursion + concat
// time: O(n * depth) or worse   space: O(n)
// ---------------------------------------------------------------
function flattenConcat(items) {
  let result = [];

  for (const item of items) {
    if (Array.isArray(item)) {
      result = result.concat(flattenConcat(item)); // copies result every time
    } else {
      result.push(item);
    }
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Recursion with one shared list (write this one)
// time: O(n)   space: O(depth) + output
// ---------------------------------------------------------------
function flatten(items) {
  const result = [];

  function visit(list) {
    for (const item of list) {
      if (Array.isArray(item)) {
        visit(item); // same problem, one level deeper
      } else {
        result.push(item);
        //> item, result
      }
    }
  }

  visit(items);

  return result;
}

// DRY RUN of flatten   (your own input: npm run dry flatten-array ...)
//   input: [1,[2,[3,4],5],[6,7]]
//
//   item | result
//   -----|----------------------
//   1    | [1]
//   2    | [1, 2]
//   3    | [1, 2, 3]
//   4    | [1, 2, 3, 4]
//   5    | [1, 2, 3, 4, 5]
//   6    | [1, 2, 3, 4, 5, 6]
//   7    | [1, 2, 3, 4, 5, 6, 7]
//
//   answer: [1, 2, 3, 4, 5, 6, 7]

// ---------------------------------------------------------------
// WAY 3 · Stack, no recursion
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function flattenStack(items) {
  const stack = [...items];
  const result = [];

  while (stack.length > 0) {
    const item = stack.pop();

    if (Array.isArray(item)) {
      stack.push(...item);
    } else {
      result.push(item);
    }
  }

  // We took items from the back, so the order is reversed
  result.reverse();

  return result;
}

// COMPARE
//   way                              time                    space               right when
//   Recursion + concat               O(n * depth) or worse   O(n)                pure functions
//   Recursion with one shared list   O(n)                    O(depth) + output   the default answer
//   Stack, no recursion              O(n)                    O(n)                very deep nesting
//
// FOLLOW-UPS
//   Built in: items.flat(Infinity).
//
// REMEMBER
//   "The same thing inside itself" -> recursion. A stack can replace any recursion.

module.exports = { flattenConcat, flatten, flattenStack };
