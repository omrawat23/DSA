// Star Patterns (Easy)
//
// 1. IN PLAIN WORDS
//   Return the rows of a shape with n levels. kind is "triangle", "inverted", "pyramid" or "diamond".
//
// 2. EXAMPLES
//   "triangle", 3  -> ["*", "**", "***"]
//   "pyramid", 3   -> ["  *", " ***", "*****"]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Nothing to speed up. The skill is turning a picture into a formula per row.
//
// 4. THE PROPERTY
//   Ask for each row i, from 1 to n: how many spaces, and how many stars?
//     triangle   0 spaces,      i stars
//     inverted   0 spaces,      n - i + 1 stars
//     pyramid    n - i spaces,  2 * i - 1 stars
//     diamond    a pyramid, then its rows again from n - 1 down to 1
//
// FROM YOUR NOTION
//   this covers your pages Patterns in JS and StarPattern.

// ---------------------------------------------------------------
// WAY 1 · Loops only
// time: O(n^2)   space: O(n) per row
// ---------------------------------------------------------------
function makeRow(spaces, stars) {
  let row = "";

  for (let s = 0; s < spaces; s++) {
    row += " ";
  }

  for (let s = 0; s < stars; s++) {
    row += "*";
  }

  return row;
}

function starPatternLoops(kind, n) {
  const rows = [];

  for (let i = 1; i <= n; i++) {
    if (kind === "triangle") {
      rows.push(makeRow(0, i));
    } else if (kind === "inverted") {
      rows.push(makeRow(0, n - i + 1));
    } else {
      rows.push(makeRow(n - i, 2 * i - 1)); // pyramid, or the top of a diamond
    }
  }

  if (kind === "diamond") {
    // The bottom half skips row n, or the widest row would appear twice
    for (let i = n - 1; i >= 1; i--) {
      rows.push(makeRow(n - i, 2 * i - 1));
    }
  }

  return rows;
}

// ---------------------------------------------------------------
// WAY 2 · repeat() (write this one)
// time: O(n^2)   space: O(n) per row
// ---------------------------------------------------------------
function starPattern(kind, n) {
  const rows = [];

  for (let i = 1; i <= n; i++) {
    let spaces = 0;
    let stars = i;

    if (kind === "inverted") {
      stars = n - i + 1;
    }

    if (kind === "pyramid" || kind === "diamond") {
      spaces = n - i;
      stars = 2 * i - 1;
    }
    //> i, spaces, stars

    rows.push(" ".repeat(spaces) + "*".repeat(stars));
  }

  if (kind === "diamond") {
    const top = rows.slice(0, n - 1); // everything except the widest row
    top.reverse();
    rows.push(...top);
  }

  return rows;
}

// DRY RUN of starPattern   (your own input: npm run dry star-patterns ...)
//   input: "pyramid", 4
//
//   i | spaces | stars
//   --|--------|------
//   1 | 3      | 1
//   2 | 2      | 3
//   3 | 1      | 5
//   4 | 0      | 7
//
//   answer: [   *,   ***,  *****, *******]

// COMPARE
//   way          time     space          right when
//   Loops only   O(n^2)   O(n) per row   learning nested loops
//   repeat()     O(n^2)   O(n) per row   everyday code
//
// REMEMBER
//   Write a small table of row, spaces, stars before writing any loop.

module.exports = { starPatternLoops, starPattern };
