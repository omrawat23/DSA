// LeetCode 97 · Interleaving String (Interweaving Strings) (Medium)
// https://leetcode.com/problems/interleaving-string/
// On your AlgoExpert list: number 62
//
// 1. IN PLAIN WORDS
//   Can c be made by mixing a and b, with each of them keeping its own order?
//
// 2. EXAMPLES
//   "aab", "axy", "aaxaby"  -> true
//   "ab", "cd", "acdbx"     -> false   wrong length
//
// 3. WHY THE FIRST IDEA IS SLOW
//   When a and b start with the same letter both choices must be tried: 2^n. Different
//   choices arrive at the same (used i of a, used j of b).
//
// 4. THE PROPERTY
//   The position in c is always i + j, so (i, j) says everything -> only n * m states.

// ---------------------------------------------------------------
// WAY 1 · Try both
// time: O(2^(n + m))   space: O(n + m)
// ---------------------------------------------------------------
function interleaveBrute(a, b, c, i = 0, j = 0) {
  if (a.length + b.length !== c.length) {
    return false;
  }

  if (i + j === c.length) {
    return true;
  }

  const next = c[i + j];

  if (i < a.length && a[i] === next && interleaveBrute(a, b, c, i + 1, j)) {
    return true;
  }

  return j < b.length && b[j] === next && interleaveBrute(a, b, c, i, j + 1);
}

// ---------------------------------------------------------------
// WAY 2 · Remember dead ends (write this one)
// time: O(n * m)   space: O(n * m)
// ---------------------------------------------------------------
function interleaveMemo(a, b, c) {
  if (a.length + b.length !== c.length) {
    return false;
  }

  const deadEnds = new Set(); // "i,j" pairs already known to fail

  function canFinish(i, j) {
    if (i + j === c.length) {
      return true;
    }

    const key = `${i},${j}`;
    //> usedA: a.slice(0, i), usedB: b.slice(0, j), next: c[i + j], knownDeadEnd: deadEnds.has(key)

    if (deadEnds.has(key)) {
      return false;
    }

    const next = c[i + j];

    if (i < a.length && a[i] === next && canFinish(i + 1, j)) {
      return true;
    }

    if (j < b.length && b[j] === next && canFinish(i, j + 1)) {
      return true;
    }

    deadEnds.add(key);

    return false;
  }

  return canFinish(0, 0);
}

// DRY RUN of interleaveMemo   (your own input: npm run dry 97 ...)
//   input: "aab", "axy", "aaxaby"
//
//   usedA | usedB | next | knownDeadEnd
//   ------|-------|------|-------------
//   ""    | ""    | a    | false
//   a     | ""    | a    | false
//   aa    | ""    | x    | false
//   a     | a     | x    | false
//   a     | ax    | a    | false
//   aa    | ax    | b    | false
//   aab   | ax    | y    | false
//
//   answer: true

// ---------------------------------------------------------------
// WAY 3 · Table
// time: O(n * m)   space: O(m)
// ---------------------------------------------------------------
function interleaveTable(a, b, c) {
  if (a.length + b.length !== c.length) {
    return false;
  }

  // possible[j] = can the first i of a and j of b make the start of c?
  const possible = new Array(b.length + 1).fill(false);

  for (let i = 0; i <= a.length; i++) {
    for (let j = 0; j <= b.length; j++) {
      if (i === 0 && j === 0) {
        possible[0] = true;
        continue;
      }

      const next = c[i + j - 1];
      const lastFromA = i > 0 && a[i - 1] === next && possible[j]; // value from the row above
      const lastFromB = j > 0 && b[j - 1] === next && possible[j - 1];

      possible[j] = lastFromA || lastFromB;
    }
  }

  return possible[b.length];
}

// COMPARE
//   way                  time           space      right when
//   Try both             O(2^(n + m))   O(n + m)   say it first
//   Remember dead ends   O(n * m)       O(n * m)   smallest change to the recursion
//   Table                O(n * m)       O(m)       no recursion
//
// REMEMBER
//   Find the few numbers that describe the situation completely. Those are the table's axes.

module.exports = { interleaveBrute, interleaveMemo, interleaveTable };
