// LeetCode 143 · Reorder List (Medium)
// https://leetcode.com/problems/reorder-list/
//
// 1. IN PLAIN WORDS
//   Reorder in place: first, last, second, second-last, and so on.
//
// 2. EXAMPLES
//   1 -> 2 -> 3 -> 4       gives  1 -> 4 -> 2 -> 3
//   1 -> 2 -> 3 -> 4 -> 5  gives  1 -> 5 -> 2 -> 4 -> 3
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Walking to the last node again and again, or copying all nodes into an array.
//
// 4. THE PROPERTY
//   The new list takes turns between the first half and the REVERSED second half. All three steps are
//   known: find the middle, reverse, merge.

// ---------------------------------------------------------------
// WAY 1 · Nodes in an array
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function reorderArray(head) {
  const nodes = [];
  let node = head;

  while (node !== null) {
    nodes.push(node);
    node = node.next;
  }

  let left = 0;
  let right = nodes.length - 1;

  while (left < right) {
    nodes[left].next = nodes[right];
    left++;

    if (left === right) {
      break;
    }

    nodes[right].next = nodes[left];
    right--;
  }

  nodes[left].next = null;
}

// ---------------------------------------------------------------
// WAY 2 · Middle, reverse, merge (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function reorderList(head) {
  // Step 1: find the middle. slow stops at the end of the first half
  let slow = head;
  let fast = head;

  while (fast.next !== null && fast.next.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // Step 2: cut there and reverse the second half
  let current = slow.next;
  slow.next = null;
  let reversed = null;

  while (current !== null) {
    const next = current.next;
    current.next = reversed;
    reversed = current;
    current = next;
  }

  // Step 3: take turns. The first half is as long, or one longer
  let first = head;
  let second = reversed;

  while (second !== null) {
    //> first: first.value, thenSecond: second.value
    const firstNext = first.next;
    const secondNext = second.next;

    first.next = second;
    second.next = firstNext;

    first = firstNext;
    second = secondNext;
  }
}

// DRY RUN of reorderList   (your own input: npm run dry 143 ...)
//   input: [1,2,3,4]
//
//   first | thenSecond
//   ------|-----------
//   1     | 4
//   2     | 3
//
//   answer: [1, 4, 2, 3]

// COMPARE
//   way                      time   space   right when
//   Nodes in an array        O(n)   O(n)    simple
//   Middle, reverse, merge   O(n)   O(1)    the default answer
//
// REMEMBER
//   Slow/fast for the middle, reverse, merge. Many list problems are made of these three.

module.exports = { reorderArray, reorderList };
