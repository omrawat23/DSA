// Rectangle Mania (Hard)
// On your AlgoExpert list: number 79
//
// 1. IN PLAIN WORDS
//   Given different points, count the rectangles whose sides are horizontal and vertical.
//
// 2. EXAMPLES
//   [[0, 0], [0, 1], [1, 1], [1, 0], [2, 1], [2, 0]]  -> 3   two small ones and one wide one
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Checking every group of four points is O(n^4).
//
// 4. THE PROPERTY
//   Two OPPOSITE corners fix the whole rectangle: the other two corners must be at (x1, y2) and
//   (x2, y1). "Is that point there?" is a lookup -> Set.

// ---------------------------------------------------------------
// WAY 1 · Search for the corners
// time: O(n^3)   space: O(1)
// ---------------------------------------------------------------
function rectanglesBrute(points) {
  let count = 0;

  function exists(x, y) {
    return points.some((point) => point[0] === x && point[1] === y);
  }

  for (const [x1, y1] of points) {
    for (const [x2, y2] of points) {
      // Only bottom-left with top-right, so each rectangle is counted once
      const isDiagonal = x2 > x1 && y2 > y1;

      if (isDiagonal && exists(x1, y2) && exists(x2, y1)) {
        count++;
      }
    }
  }

  return count;
}

// ---------------------------------------------------------------
// WAY 2 · Corners in a Set (write this one)
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function rectangles(points) {
  // Text keys, because a Set compares arrays by reference
  const places = new Set();

  for (const [x, y] of points) {
    places.add(`${x},${y}`);
  }

  let count = 0;

  for (const [x1, y1] of points) {
    for (const [x2, y2] of points) {
      const isDiagonal = x2 > x1 && y2 > y1;

      if (!isDiagonal) {
        continue;
      }

      const hasTopLeft = places.has(`${x1},${y2}`);
      const hasBottomRight = places.has(`${x2},${y1}`);
      //> from: [x1, y1], to: [x2, y2], hasTopLeft, hasBottomRight

      if (hasTopLeft && hasBottomRight) {
        count++;
      }
    }
  }

  return count;
}

// DRY RUN of rectangles   (your own input: npm run dry rectangle-mania ...)
//   input: [[0,0],[0,1],[1,1],[1,0],[2,1],[2,0]]
//
//   from   | to     | hasTopLeft | hasBottomRight
//   -------|--------|------------|---------------
//   [0, 0] | [1, 1] | true       | true
//   [0, 0] | [2, 1] | true       | true
//   [1, 0] | [2, 1] | true       | true
//
//   answer: 3

// ---------------------------------------------------------------
// WAY 3 · Pairs of vertical sides
// time: O(n^2)   space: O(n^2)
// ---------------------------------------------------------------
// Two vertical sides with the same bottom and top make a rectangle. Go from left to right:
// each new side forms one rectangle with every equal side already seen.
function rectanglesSides(points) {
  const columns = new Map(); // x -> list of y

  for (const [x, y] of points) {
    if (!columns.has(x)) {
      columns.set(x, []);
    }

    columns.get(x).push(y);
  }

  const sidesSeen = new Map(); // "bottom,top" -> how many sides so far
  let count = 0;

  for (const ys of columns.values()) {
    ys.sort((a, b) => a - b);

    for (let i = 0; i < ys.length; i++) {
      for (let j = i + 1; j < ys.length; j++) {
        const key = `${ys[i]},${ys[j]}`;
        const seen = sidesSeen.get(key) || 0;

        count += seen;
        sidesSeen.set(key, seen + 1);
      }
    }
  }

  return count;
}

// COMPARE
//   way                       time     space    right when
//   Search for the corners    O(n^3)   O(1)     say it first
//   Corners in a Set          O(n^2)   O(n)     the default answer
//   Pairs of vertical sides   O(n^2)   O(n^2)   seeing it as counting pairs
//
// REMEMBER
//   Fix the parts that decide everything (a diagonal), then look the rest up.

module.exports = { rectanglesBrute, rectangles, rectanglesSides };
