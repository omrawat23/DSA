// LeetCode 142 · Find Loop (Linked List Cycle II) (Medium)
// https://leetcode.com/problems/linked-list-cycle-ii/
// On your AlgoExpert list: number 58
//
// 1. IN PLAIN WORDS
//   The last node may point back into the list. Return the node where the loop starts, or null.
//
// 2. EXAMPLES
//   3 -> 2 -> 0 -> -4 -> back to 2   gives the node 2
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Remembering every visited node in a Set takes O(n) memory.
//
// 4. THE PROPERTY
//   Let one pointer walk and another run at double speed. In a loop, the runner catches the
//   walker. Say the loop starts a steps from the head, and they meet b steps into it.
//     the runner went twice as far as the walker: 2 * (a + b)
//     the extra a + b steps are whole laps, so walking a more steps from the meeting
//     point ends exactly at the start of the loop.
//   The head is also a steps away from there. So walk from both, and they meet at the start.

// ---------------------------------------------------------------
// WAY 1 · Remember visited nodes
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function findLoopSet(head) {
  const visited = new Set();
  let node = head;

  while (node !== null) {
    if (visited.has(node)) {
      return node;
    }

    visited.add(node);
    node = node.next;
  }

  return null;
}

// ---------------------------------------------------------------
// WAY 2 · Slow and fast (Floyd) (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function findLoop(head) {
  let slow = head;
  let fast = head;

  // Step 1: do they meet? fast moves two at a time, so check both steps
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    //> slow: slow.value, fast: fast ? fast.value : null

    if (slow === fast) {
      // Step 2: walk from the head and from the meeting point, one step each
      let start = head;

      while (start !== slow) {
        start = start.next;
        slow = slow.next;
      }

      return start;
    }
  }

  return null; // fast fell off the end, so there's no loop
}

// DRY RUN of findLoop   (your own input: npm run dry 142 ...)
//   input: [3,2,0,-4], 1
//
//   slow | fast
//   -----|-----
//   2    | 0
//   0    | 2
//   -4   | -4
//
//   answer: 1

// COMPARE
//   way                      time   space   right when
//   Remember visited nodes   O(n)   O(n)    clearest
//   Slow and fast (Floyd)    O(n)   O(1)    the default answer
//
// FOLLOW-UPS
//   Find a duplicate number in O(1) space (LC 287)? Treat nums[i] as "next". Same algorithm.
//
// REMEMBER
//   Slow and fast meet inside a loop. Then head and meeting point meet at its start.

module.exports = { findLoopSet, findLoop };
