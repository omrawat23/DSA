// LeetCode 206 · Reverse Linked List (Easy)
// https://leetcode.com/problems/reverse-linked-list/
// On your AlgoExpert list: number 59
//
// 1. IN PLAIN WORDS
//   Turn every arrow around and return the new first node. A node is { value, next }.
//
// 2. EXAMPLES
//   1 -> 2 -> 3  gives  3 -> 2 -> 1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Copying the values into an array and back uses O(n) memory.
//
// 4. THE PROPERTY
//   Only the arrows have to change, and each one can be flipped while passing.
//   Flipping loses the way forward, so save the next node first.

// ---------------------------------------------------------------
// WAY 1 · Copy the values
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function reverseListCopy(head) {
  const values = [];
  let node = head;

  while (node !== null) {
    values.push(node.value);
    node = node.next;
  }

  node = head;

  while (node !== null) {
    node.value = values.pop();
    node = node.next;
  }

  return head;
}

// ---------------------------------------------------------------
// WAY 2 · Three pointers (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function reverseList(head) {
  let previous = null; // the part already reversed
  let current = head; // the part still to do

  while (current !== null) {
    //> current: current.value, pointsAt: current.next ? current.next.value : null, nowPointsAt: previous ? previous.value : null
    const next = current.next; // 1. save the way forward
    current.next = previous; // 2. flip the arrow
    previous = current; // 3. this node is done
    current = next; // 4. move on
  }

  return previous; // current fell off the end, so previous is the new head
}

// DRY RUN of reverseList   (your own input: npm run dry 206 ...)
//   input: [1,2,3]
//
//   current | pointsAt | nowPointsAt
//   --------|----------|------------
//   1       | 2        | null
//   2       | 3        | 1
//   3       | null     | 2
//
//   answer: [3, 2, 1]

// ---------------------------------------------------------------
// WAY 3 · Recursion
// time: O(n)   space: O(n) call stack
// ---------------------------------------------------------------
function reverseListRecursive(head) {
  if (head === null || head.next === null) {
    return head;
  }

  const newHead = reverseListRecursive(head.next); // the rest is reversed now

  head.next.next = head; // the node after me must point back at me
  head.next = null; // and I'm the last one now

  return newHead;
}

// COMPARE
//   way               time   space             right when
//   Copy the values   O(n)   O(n)              say it first
//   Three pointers    O(n)   O(1)              the default answer
//   Recursion         O(n)   O(n) call stack   recursion practice
//
// REMEMBER
//   Save, flip, step, step.

module.exports = { reverseListCopy, reverseList, reverseListRecursive };
