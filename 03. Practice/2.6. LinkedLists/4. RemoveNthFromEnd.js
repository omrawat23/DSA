// LeetCode 19 · Remove Nth Node From End (Medium)
// https://leetcode.com/problems/remove-nth-node-from-end-of-list/
// On your AlgoExpert list: number 32
//
// 1. IN PLAIN WORDS
//   Remove the nth node counted from the end, and return the head.
//
// 2. EXAMPLES
//   1 -> 2 -> 3 -> 4 -> 5, 2  gives  1 -> 2 -> 3 -> 5
//   1, 1                      gives  an empty list
//
// 3. WHY THE FIRST IDEA IS SLOW
//   One walk to count the nodes, then a second walk to the right place.
//
// 4. THE PROPERTY
//   Keep two pointers n steps apart. When the front one falls off the end, the back one
//   is exactly n from the end.

// ---------------------------------------------------------------
// WAY 1 · Count first
// time: O(n), two walks   space: O(1)
// ---------------------------------------------------------------
function removeNthCount(head, n) {
  let length = 0;
  let node = head;

  while (node !== null) {
    length++;
    node = node.next;
  }

  const dummy = { value: null, next: head };
  let before = dummy;

  for (let step = 0; step < length - n; step++) {
    before = before.next;
  }

  before.next = before.next.next;

  return dummy.next;
}

// ---------------------------------------------------------------
// WAY 2 · Two pointers, n apart (write this one)
// time: O(n), one walk   space: O(1)
// ---------------------------------------------------------------
function removeNthFromEnd(head, n) {
  const dummy = { value: null, next: head }; // for when the head itself goes
  let front = head;
  let back = dummy;

  // Step 1: a head start of n
  for (let step = 0; step < n; step++) {
    front = front.next;
  }

  // Step 2: walk together. back began one node earlier, so it stops BEFORE the target
  while (front !== null) {
    //> front: front.value, back: back.value
    front = front.next;
    back = back.next;
  }

  // Step 3: step over the target
  back.next = back.next.next;

  return dummy.next;
}

// DRY RUN of removeNthFromEnd   (your own input: npm run dry 19 ...)
//   input: [1,2,3,4,5], 2
//
//   front | back
//   ------|-----
//   3     | null
//   4     | 1
//   5     | 2
//
//   answer: [1, 2, 3, 5]

// COMPARE
//   way                     time              space   right when
//   Count first             O(n), two walks   O(1)    perfectly fine
//   Two pointers, n apart   O(n), one walk    O(1)    the default answer
//
// REMEMBER
//   "From the end" -> two pointers with a fixed gap.

module.exports = { removeNthCount, removeNthFromEnd };
