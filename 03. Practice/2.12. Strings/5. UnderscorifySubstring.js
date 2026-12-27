// Underscorify Substring (Hard)
// On your AlgoExpert list: number 69
//
// 1. IN PLAIN WORDS
//   Put "_" around every appearance of sub in the text. If two overlap or touch, share one pair.
//
// 2. EXAMPLES
//   "testthis is a testtest", "test"  -> "_test_this is a _testtest_"
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Inserting underscores directly changes all the later positions.
//
// 4. THE PROPERTY
//   Each match is an interval [start, end). Overlapping or touching intervals merge, just like
//   meetings. Then build the new text once.

// ---------------------------------------------------------------
// WAY 1 · Mark covered letters
// time: O(n * m)   space: O(n)
// ---------------------------------------------------------------
function underscorifyMarks(text, sub) {
  // Two extra false values, so "before the start" and "after the end" just work
  const covered = new Array(text.length + 2).fill(false);

  for (let start = 0; start + sub.length <= text.length; start++) {
    if (text.startsWith(sub, start)) {
      for (let i = start; i < start + sub.length; i++) {
        covered[i + 1] = true;
      }
    }
  }

  let result = "";

  for (let i = 0; i <= text.length; i++) {
    // An underscore goes wherever covered changes
    if (covered[i] !== covered[i + 1]) {
      result += "_";
    }

    if (i < text.length) {
      result += text[i];
    }
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Merge intervals (write this one)
// time: O(n * m)   space: O(n)
// ---------------------------------------------------------------
function underscorify(text, sub) {
  // Step 1: find the matches in order, merging as we go
  const intervals = [];

  for (let start = 0; start + sub.length <= text.length; start++) {
    if (!text.startsWith(sub, start)) {
      continue;
    }

    const end = start + sub.length; // one past the last letter
    const last = intervals[intervals.length - 1];

    if (last !== undefined && start <= last[1]) {
      last[1] = end; // overlaps (<) or touches (=): make it longer
    } else {
      intervals.push([start, end]);
    }
    //> matchAt: start, intervals
  }

  // Step 2: copy the text, adding an underscore on both sides of each interval
  let result = "";
  let copied = 0;

  for (const [start, end] of intervals) {
    result += text.slice(copied, start);
    result += "_" + text.slice(start, end) + "_";
    copied = end;
  }

  result += text.slice(copied); // the rest

  return result;
}

// DRY RUN of underscorify   (your own input: npm run dry underscorify ...)
//   input: "testthis is a testtest", "test"
//
//   matchAt | intervals
//   --------|-------------------
//   0       | [[0, 4]]
//   14      | [[0, 4], [14, 18]]
//   18      | [[0, 4], [14, 22]]
//
//   answer: _test_this is a _testtest_

// COMPARE
//   way                    time       space   right when
//   Mark covered letters   O(n * m)   O(n)    simplest, very hard to get wrong
//   Merge intervals        O(n * m)   O(n)    the default answer
//
// REMEMBER
//   Find first, then change. Overlapping ranges -> merge intervals.

module.exports = { underscorifyMarks, underscorify };
