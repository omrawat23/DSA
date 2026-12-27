// LeetCode 684 · Redundant Connection (Medium)
// https://leetcode.com/problems/redundant-connection/
//
// 1. IN PLAIN WORDS
//   A tree with places 1 to n got one extra link. Return the link that can be removed to get a tree
//   again. If there are several, the last one in the list.
//
// 2. EXAMPLES
//   [[1, 2], [1, 3], [2, 3]]  -> [2, 3]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Removing each link in turn and checking whether everything is still connected.
//
// 4. THE PROPERTY
//   Add the links one at a time. The first link between two places that are ALREADY connected closes
//   the loop, and it's also the last link of the loop in the list.

// ---------------------------------------------------------------
// WAY 1 · Remove each one and test
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function redundantBrute(links) {
  const n = links.length;

  // From the back, because the last possible one wins
  for (let skip = n - 1; skip >= 0; skip--) {
    const rest = links.filter((_, i) => i !== skip);
    const visited = new Set([1]);
    const queue = [1];

    for (const place of queue) {
      for (const [a, b] of rest) {
        let next = null;

        if (a === place) {
          next = b;
        }

        if (b === place) {
          next = a;
        }

        if (next !== null && !visited.has(next)) {
          visited.add(next);
          queue.push(next);
        }
      }
    }

    if (visited.size === n) {
      return links[skip];
    }
  }
}

// ---------------------------------------------------------------
// WAY 2 · Union find (write this one)
// time: almost O(n)   space: O(n)
// ---------------------------------------------------------------
function findRedundant(links) {
  const parent = [];

  // Places start at 1, so index 0 stays unused
  for (let place = 0; place <= links.length; place++) {
    parent.push(place);
  }

  function find(place) {
    while (parent[place] !== place) {
      parent[place] = parent[parent[place]];
      place = parent[place];
    }

    return place;
  }

  for (const [a, b] of links) {
    const topA = find(a);
    const topB = find(b);
    //> link: [a, b], topA, topB

    if (topA === topB) {
      return [a, b];
    }

    parent[topB] = topA;
  }
}

// DRY RUN of findRedundant   (your own input: npm run dry 684 ...)
//   input: [[1,2],[1,3],[2,3]]
//
//   link   | topA | topB
//   -------|------|-----
//   [1, 2] | 1    | 2
//   [1, 3] | 1    | 3
//   [2, 3] | 1    | 1
//
//   answer: [2, 3]

// COMPARE
//   way                        time          space   right when
//   Remove each one and test   O(n^2)        O(n)    say it first
//   Union find                 almost O(n)   O(n)    the default answer
//
// REMEMBER
//   A link inside one group closes a loop.

module.exports = { redundantBrute, findRedundant };
