// LeetCode 269 · Alien Dictionary (Hard)
// https://leetcode.com/problems/alien-dictionary/
//
// 1. IN PLAIN WORDS
//   The words are sorted by an unknown alphabet. Return the letters in a possible order, or "" if the
//   list contradicts itself.
//
// 2. EXAMPLES
//   ["wrt", "wrf", "er", "ett", "rftt"]  -> "wertf"
//   ["abc", "ab"]                        -> ""   a prefix must come first
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying every order of the letters: 26!.
//
// 4. THE PROPERTY
//   Two neighbouring words tell exactly one fact: at the first difference, the first word's letter
//   comes earlier. Collect the facts as arrows, and it's a topological sort.

// ---------------------------------------------------------------
// WAY 1 · Try every order
// time: O(letters! * total)   space: O(letters)
// ---------------------------------------------------------------
function alienBrute(words) {
  const letters = [...new Set(words.join(""))];

  function isSorted(order) {
    for (let w = 1; w < words.length; w++) {
      const before = words[w - 1];
      const after = words[w];
      let i = 0;

      while (i < before.length && i < after.length && before[i] === after[i]) {
        i++;
      }

      if (i === after.length && before.length > after.length) {
        return false;
      }

      if (i < before.length && i < after.length && order.indexOf(before[i]) > order.indexOf(after[i])) {
        return false;
      }
    }

    return true;
  }

  function build(order) {
    if (order.length === letters.length) {
      if (isSorted(order)) {
        return order;
      }

      return "";
    }

    for (const letter of letters) {
      if (!order.includes(letter)) {
        const found = build(order + letter);

        if (found !== "") {
          return found;
        }
      }
    }

    return "";
  }

  return build("");
}

// ---------------------------------------------------------------
// WAY 2 · Topological sort (write this one)
// time: O(total letters)   space: O(1), at most 26 letters
// ---------------------------------------------------------------
function alienOrder(words) {
  const after = new Map(); // letter -> letters that come later
  const waitingFor = new Map(); // letter -> how many come before it

  for (const letter of words.join("")) {
    after.set(letter, new Set());
    waitingFor.set(letter, 0);
  }

  // Step 1: one fact per pair of neighbours
  for (let w = 1; w < words.length; w++) {
    const first = words[w - 1];
    const second = words[w];
    const shorter = Math.min(first.length, second.length);
    let i = 0;

    while (i < shorter && first[i] === second[i]) {
      i++;
    }

    if (i === shorter) {
      if (first.length > second.length) {
        return ""; // "abc" can't stand before "ab"
      }

      continue; // no fact to learn
    }

    // The same fact twice must not be counted twice
    if (!after.get(first[i]).has(second[i])) {
      after.get(first[i]).add(second[i]);
      waitingFor.set(second[i], waitingFor.get(second[i]) + 1);
    }
    //> words: [first, second], fact: `${first[i]} before ${second[i]}`
  }

  // Step 2: Kahn
  const order = [];

  for (const [letter, count] of waitingFor) {
    if (count === 0) {
      order.push(letter);
    }
  }

  for (const letter of order) {
    for (const next of after.get(letter)) {
      const left = waitingFor.get(next) - 1;
      waitingFor.set(next, left);

      if (left === 0) {
        order.push(next);
      }
    }
  }

  // Step 3: a letter is missing, so the facts form a circle
  if (order.length < after.size) {
    return "";
  }

  return order.join("");
}

// DRY RUN of alienOrder   (your own input: npm run dry 269 ...)
//   input: ["wrt","wrf","er","ett","rftt"]
//
//   words       | fact
//   ------------|-----------
//   [wrt, wrf]  | t before f
//   [wrf, er]   | w before e
//   [er, ett]   | r before t
//   [ett, rftt] | e before r
//
//   answer: wertf

// COMPARE
//   way                time                  space                      right when
//   Try every order    O(letters! * total)   O(letters)                 tiny alphabets, checking answers
//   Topological sort   O(total letters)      O(1), at most 26 letters   the default answer
//
// REMEMBER
//   Compare neighbours, take the FIRST difference only, then sort topologically.

module.exports = { alienBrute, alienOrder };
