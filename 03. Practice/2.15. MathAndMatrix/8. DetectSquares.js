// LeetCode 2013 · Detect Squares (Medium)
// https://leetcode.com/problems/detect-squares/
//
// 1. IN PLAIN WORDS
//   add([x, y]) adds a point, and the same point can be added several times. count([x, y]) returns how many
//   squares with sides along the axes can be made with this point and three added ones.
//
// 2. EXAMPLES
//   add (3, 10), (11, 2), (3, 2): count (11, 10) -> 1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Trying all groups of three stored points.
//
// 4. THE PROPERTY
//   The DIAGONAL partner decides the square: it must be equally far away in x and y. The other two
//   corners follow, and "how many of those do I have?" is a lookup. Copies multiply.

// ---------------------------------------------------------------
// WAY 1 · Every group of three
// time: count O(n^3)   space: O(n)
// ---------------------------------------------------------------
class SquaresBrute {
  constructor() {
    this.points = [];
  }

  add(point) {
    this.points.push(point);
  }

  count(point) {
    const [x, y] = point;
    let squares = 0;

    // diagonal corner, the corner above or below me, the corner beside me
    for (const [dx, dy] of this.points) {
      const isSquare = Math.abs(dx - x) === Math.abs(dy - y) && dx !== x;

      if (!isSquare) {
        continue;
      }

      for (const a of this.points) {
        for (const b of this.points) {
          if (a[0] === x && a[1] === dy && b[0] === dx && b[1] === y) {
            squares++;
          }
        }
      }
    }

    return squares;
  }
}

// ---------------------------------------------------------------
// WAY 2 · Diagonal + counts (write this one)
// time: add O(1), count O(n)   space: O(n)
// ---------------------------------------------------------------
class DetectSquares {
  constructor() {
    this.points = []; // with copies
    this.countOf = new Map(); // "x,y" -> copies
  }

  add(point) {
    const key = point.join(",");
    const count = this.countOf.get(key) || 0;
    this.countOf.set(key, count + 1);
    this.points.push(point);
  }

  count(point) {
    const [x, y] = point;
    let squares = 0;

    for (const [dx, dy] of this.points) {
      // Same distance both ways, and not the point itself
      const isDiagonal = Math.abs(dx - x) === Math.abs(dy - y) && dx !== x;

      if (!isDiagonal) {
        continue;
      }

      const corner1 = this.countOf.get(`${x},${dy}`) || 0;
      const corner2 = this.countOf.get(`${dx},${y}`) || 0;
      squares += corner1 * corner2;
      //> diagonal: [dx, dy], corner1, corner2, squares
    }

    return squares;
  }
}

// DRY RUN of DetectSquares   (your own input: npm run dry 2013 ...)
//   input: add([3,10]), add([11,2]), add([3,2]), count([11,10]), count([14,8]), add([11,2]),
//          count([11,10])
//
//   diagonal | corner1 | corner2 | squares
//   ---------|---------|---------|--------
//   [3, 2]   | 1       | 1       | 1
//   [3, 2]   | 2       | 1       | 2

// COMPARE
//   way                    time                   space   right when
//   Every group of three   count O(n^3)           O(n)    say it first
//   Diagonal + counts      add O(1), count O(n)   O(n)    the default answer
//
// REMEMBER
//   Rectangle Mania again: the diagonal fixes everything, the rest is a lookup.

module.exports = { SquaresBrute, DetectSquares };
