// LeetCode 286 · Walls and Gates (Medium)
// https://leetcode.com/problems/walls-and-gates/
//
// 1. IN PLAIN WORDS
//   -1 is a wall, 0 a gate, 2147483647 an empty room. Fill each room with the number of steps to its
//   nearest gate. Unreachable rooms stay as they are.
//
// 2. EXAMPLES
//   a row [0, room, room, -1, room]  -> [0, 1, 2, -1, room]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   A separate search from every room to find a gate.
//
// 4. THE PROPERTY
//   Start from the GATES, all together. BFS moves outwards one step at a time, so the first time it
//   enters a room is the shortest way.

// ---------------------------------------------------------------
// WAY 1 · Search from every room
// time: O(cells^2)   space: O(cells)
// ---------------------------------------------------------------
const ROOM = 2147483647;

function roomsBrute(rooms) {
  function stepsToGate(startRow, startCol) {
    const visited = new Set([`${startRow},${startCol}`]);
    const queue = [[startRow, startCol, 0]];

    for (const [row, col, steps] of queue) {
      if (rooms[row][col] === 0) {
        return steps;
      }

      for (const [nextRow, nextCol] of [[row + 1, col], [row - 1, col], [row, col + 1], [row, col - 1]]) {
        const isInside = nextRow >= 0 && nextCol >= 0 && nextRow < rooms.length && nextCol < rooms[0].length;
        const key = `${nextRow},${nextCol}`;

        if (isInside && rooms[nextRow][nextCol] !== -1 && !visited.has(key)) {
          visited.add(key);
          queue.push([nextRow, nextCol, steps + 1]);
        }
      }
    }

    return ROOM;
  }

  for (let row = 0; row < rooms.length; row++) {
    for (let col = 0; col < rooms[0].length; col++) {
      if (rooms[row][col] > 0) {
        rooms[row][col] = stepsToGate(row, col);
      }
    }
  }
}

// ---------------------------------------------------------------
// WAY 2 · BFS from all gates (write this one)
// time: O(cells)   space: O(cells)
// ---------------------------------------------------------------
function wallsAndGates(rooms) {
  const queue = [];

  for (let row = 0; row < rooms.length; row++) {
    for (let col = 0; col < rooms[0].length; col++) {
      if (rooms[row][col] === 0) {
        queue.push([row, col]);
      }
    }
  }

  for (const [row, col] of queue) {
    const steps = rooms[row][col] + 1;
    //> from: [row, col], distance: rooms[row][col]

    for (const [nextRow, nextCol] of [[row + 1, col], [row - 1, col], [row, col + 1], [row, col - 1]]) {
      const isInside = nextRow >= 0 && nextCol >= 0 && nextRow < rooms.length && nextCol < rooms[0].length;

      // Still the big number = nobody was here before. So no visited Set is needed
      if (isInside && rooms[nextRow][nextCol] === ROOM) {
        rooms[nextRow][nextCol] = steps;
        queue.push([nextRow, nextCol]);
      }
    }
  }
}

// DRY RUN of wallsAndGates   (your own input: npm run dry 286 ...)
//   input: [[0,2147483647,2147483647,-1,2147483647]]
//
//   from   | distance
//   -------|---------
//   [0, 0] | 0
//   [0, 1] | 1
//   [0, 2] | 2
//
//   answer: [[0, 1, 2, -1, 2147483647]]

// COMPARE
//   way                      time         space      right when
//   Search from every room   O(cells^2)   O(cells)   say it first
//   BFS from all gates       O(cells)     O(cells)   the default answer
//
// REMEMBER
//   Nearest source for every cell -> one BFS from all sources, not one per cell.

module.exports = { roomsBrute, wallsAndGates };
