// LeetCode 25 · Reverse Nodes in K-Group (Hard)
// https://leetcode.com/problems/reverse-nodes-in-k-group/
//
// 1. IN PLAIN WORDS
//   Reverse the list in groups of k. A last group with fewer than k nodes stays as it is.
//
// 2. EXAMPLES
//   1 -> 2 -> 3 -> 4 -> 5, k = 2  gives  2 -> 1 -> 4 -> 3 -> 5
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Copying the values into an array costs O(n) memory.
//
// 4. THE PROPERTY
//   Each group is a normal reversal. The care goes into the seams: the node BEFORE the group must
//   point at its new first node, and its new last node at what follows.

// ---------------------------------------------------------------
// WAY 1 · Through an array
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function reverseGroupsArray(head, k) {
  const values = [];
  let node = head;

  while (node !== null) {
    values.push(node.value);
    node = node.next;
  }

  for (let start = 0; start + k <= values.length; start += k) {
    const group = values.slice(start, start + k);
    group.reverse();
    values.splice(start, k, ...group);
  }

  node = head;

  for (const value of values) {
    node.value = value;
    node = node.next;
  }

  return head;
}

// ---------------------------------------------------------------
// WAY 2 · Relink group by group (write this one)
// time: O(n)   space: O(1)
// ---------------------------------------------------------------
function reverseKGroup(head, k) {
  const dummy = { value: null, next: head };
  let before = dummy; // the node in front of the group

  while (true) {
    // Step 1: is there a full group?
    let last = before;

    for (let step = 0; step < k && last !== null; step++) {
      last = last.next;
    }

    if (last === null) {
      return dummy.next;
    }

    // Step 2: reverse it. Starting with "after" links the group's end to the rest
    const first = before.next;
    const after = last.next;
    let previous = after;
    let current = first;

    while (current !== after) {
      const next = current.next;
      current.next = previous;
      previous = current;
      current = next;
    }
    //> groupStarted: first.value, nowStarts: last.value, after: after ? after.value : null

    // Step 3: attach it, and move on. The old first node is the last one now
    before.next = last;
    before = first;
  }
}

// DRY RUN of reverseKGroup   (your own input: npm run dry 25 ...)
//   input: [1,2,3,4,5], 2
//
//   groupStarted | nowStarts | after
//   -------------|-----------|------
//   1            | 2         | 3
//   3            | 4         | 5
//
//   answer: [2, 1, 4, 3, 5]

// COMPARE
//   way                     time   space   right when
//   Through an array        O(n)   O(n)    say it first
//   Relink group by group   O(n)   O(1)    the default answer
//
// REMEMBER
//   Check the group is full, reverse it, fix both seams.

module.exports = { reverseGroupsArray, reverseKGroup };
