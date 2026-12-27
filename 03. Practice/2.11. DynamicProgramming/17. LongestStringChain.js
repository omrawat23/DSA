// LeetCode 1048 · Longest String Chain (Medium)
// https://leetcode.com/problems/longest-string-chain/
// On your AlgoExpert list: number 77
//
// 1. IN PLAIN WORDS
//   A chain grows by adding exactly one letter anywhere: "a", "ba", "bda", "bdca".
//   What's the longest chain you can make from the words?
//
// 2. EXAMPLES
//   ["a", "b", "ba", "bca", "bda", "bdca"]  -> 4
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Comparing every word with every other, over and over along each chain.
//
// 4. THE PROPERTY
//   Turn it around. A word has few letters, so REMOVE each one and ask "is that word in the
//   list, and how long is its chain?" That's a lookup. Short words first, so it's ready.

// ---------------------------------------------------------------
// WAY 1 · Follow every chain
// time: exponential at worst   space: O(length)
// ---------------------------------------------------------------
function isNextInChain(shorter, longer) {
  if (longer.length !== shorter.length + 1) {
    return false;
  }

  for (let skip = 0; skip < longer.length; skip++) {
    const without = longer.slice(0, skip) + longer.slice(skip + 1);

    if (without === shorter) {
      return true;
    }
  }

  return false;
}

function chainBrute(words) {
  function longestFrom(word) {
    let best = 0;

    for (const next of words) {
      if (isNextInChain(word, next)) {
        best = Math.max(best, longestFrom(next));
      }
    }

    return 1 + best;
  }

  let best = 0;

  for (const word of words) {
    best = Math.max(best, longestFrom(word));
  }

  return best;
}

// ---------------------------------------------------------------
// WAY 2 · Remove a letter and look it up (write this one)
// time: O(n log n + n * L^2)   space: O(n * L)
// ---------------------------------------------------------------
// L = length of the longest word.
function longestChain(words) {
  // Step 1: short words first
  const sorted = [...words];
  sorted.sort((a, b) => a.length - b.length);

  const chainOf = new Map(); // word -> longest chain that ends with it
  let best = 0;

  for (const word of sorted) {
    let length = 1;

    // Step 2: remove each letter in turn
    for (let skip = 0; skip < word.length; skip++) {
      const shorter = word.slice(0, skip) + word.slice(skip + 1);
      const shorterChain = chainOf.get(shorter) || 0;
      length = Math.max(length, shorterChain + 1);
    }

    chainOf.set(word, length);
    best = Math.max(best, length);
    //> word, length, best
  }

  return best;
}

// DRY RUN of longestChain   (your own input: npm run dry 1048 ...)
//   input: ["a","b","ba","bca","bda","bdca"]
//
//   word | length | best
//   -----|--------|-----
//   a    | 1      | 1
//   b    | 1      | 1
//   ba   | 2      | 2
//   bca  | 3      | 3
//   bda  | 3      | 3
//   bdca | 4      | 4
//
//   answer: 4

// COMPARE
//   way                              time                   space       right when
//   Follow every chain               exponential at worst   O(length)   say it first
//   Remove a letter and look it up   O(n log n + n * L^2)   O(n * L)    the default answer
//
// REMEMBER
//   Can't search forwards cheaply? Search backwards: generate the few possible predecessors.

module.exports = { chainBrute, longestChain };
