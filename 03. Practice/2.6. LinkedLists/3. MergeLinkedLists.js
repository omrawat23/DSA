// LeetCode 21 · Merge Two Sorted Linked Lists (Easy)
// https://leetcode.com/problems/merge-two-sorted-lists/
// On your AlgoExpert list: number 60
//
// 1. IN PLAIN WORDS
//   Join two sorted lists into one sorted list by relinking the nodes.
//
// 2. EXAMPLES
//   1 -> 3 and 2 -> 4  gives  1 -> 2 -> 3 -> 4
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Collecting all the values, sorting them and building a new list ignores the order we have.
//
// 4. THE PROPERTY
//   The smallest remaining node is at the front of one of the lists (Merge Sorted Arrays).

// ---------------------------------------------------------------
// WAY 1 · Collect and sort
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function mergeListsBrute(a, b) {
  const values = [];

  for (const head of [a, b]) {
    let node = head;

    while (node !== null) {
      values.push(node.value);
      node = node.next;
    }
  }

  values.sort((x, y) => x - y);

  // Build from the back, so each new node can point at the one after it
  let head = null;

  for (let i = values.length - 1; i >= 0; i--) {
    head = { value: values[i], next: head };
  }

  return head;
}

// ---------------------------------------------------------------
// WAY 2 · Dummy head (write this one)
// time: O(n + m)   space: O(1)
// ---------------------------------------------------------------
function mergeLists(a, b) {
  const dummy = { value: null, next: null }; // so the first node isn't special
  let tail = dummy;

  while (a !== null && b !== null) {
    //> aFront: a.value, bFront: b.value, takes: Math.min(a.value, b.value)
    if (a.value <= b.value) {
      tail.next = a;
      a = a.next;
    } else {
      tail.next = b;
      b = b.next;
    }

    tail = tail.next;
  }

  // One list is empty. The rest of the other is already linked and sorted
  if (a !== null) {
    tail.next = a;
  } else {
    tail.next = b;
  }

  return dummy.next;
}

// DRY RUN of mergeLists   (your own input: npm run dry 21 ...)
//   input: [1,3], [2,4]
//
//   aFront | bFront | takes
//   -------|--------|------
//   1      | 2      | 1
//   3      | 2      | 2
//   3      | 4      | 3
//
//   answer: [1, 2, 3, 4]

// ---------------------------------------------------------------
// WAY 3 · Recursion
// time: O(n + m)   space: O(n + m) call stack
// ---------------------------------------------------------------
function mergeListsRecursive(a, b) {
  if (a === null) {
    return b;
  }

  if (b === null) {
    return a;
  }

  if (a.value <= b.value) {
    a.next = mergeListsRecursive(a.next, b);
    return a;
  }

  b.next = mergeListsRecursive(a, b.next);
  return b;
}

// COMPARE
//   way                time         space                 right when
//   Collect and sort   O(n log n)   O(n)                  say it first
//   Dummy head         O(n + m)     O(1)                  the default answer
//   Recursion          O(n + m)     O(n + m) call stack   short lists
//
// REMEMBER
//   Building a list? Start with a dummy node and keep a tail.

module.exports = { mergeListsBrute, mergeLists, mergeListsRecursive };
