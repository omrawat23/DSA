// LeetCode 141 · Linked List Cycle (Easy)
// https://leetcode.com/problems/linked-list-cycle/
//
// 1. IN PLAIN WORDS
//   Does the list loop back into itself? A node is { value, next }.
//
// 2. EXAMPLES
//   3 -> 2 -> 0 -> back to 2  -> true
//   1 -> 2                    -> false
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Remembering every visited node costs O(n) memory.
//
// 4. THE PROPERTY
//   Two runners on a circular track, one twice as fast: the gap shrinks by 1 each step, so they must
//   meet. On a straight track the fast one simply reaches the end.

// ---------------------------------------------------------------
// WAY 1 · Remember visited nodes
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function hasCycleSet(head) {
  const visited = new Set();
  let node = head;

  while (node !== null) {
    if (visited.has(node)) {
      return true;
    }

    visited.add(node);
    node = node.next;
  }

  return false;
}

// ---------------------------------------------------------------
// WAY 2 · Slow and fast (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function hasCycle(head) {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    //> slow: slow.value, fast: fast ? fast.value : null

    // Compare the nodes, not their values: values may repeat
    if (slow === fast) {
      return true;
    }
  }

  return false;
}

// DRY RUN of hasCycle   (your own input: npm run dry 141 ...)
//   input: [3,2,0,-4], 1
//
//   slow | fast
//   -----|-----
//   2    | 0
//   0    | 2
//   -4   | -4
//
//   answer: true

// COMPARE
//   way                      time   space   right when
//   Remember visited nodes   O(n)   O(n)    clearest
//   Slow and fast            O(n)   O(1)    the default answer
//
// FOLLOW-UPS
//   Where does the loop start (LC 142)? See Find Loop.
//
// REMEMBER
//   Fast falls off the end, or they meet.

module.exports = { hasCycleSet, hasCycle };
