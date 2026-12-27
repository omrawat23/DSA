// LeetCode 138 · Copy List With Random Pointer (Medium)
// https://leetcode.com/problems/copy-list-with-random-pointer/
//
// 1. IN PLAIN WORDS
//   Each node is { value, next, random }, and random points at any node or null. Make a full copy that
//   shares no node with the original.
//
// 2. EXAMPLES
//   a -> b, a.random = b, b.random = b   gives new nodes A -> B with A.random = B, B.random = B
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each random link, counting which position it points at, then walking there in the copy.
//
// 4. THE PROPERTY
//   random may point at a node that isn't copied yet. We need a lookup: old node -> its copy.
//   Keys are the node objects themselves, which a Map allows.

// ---------------------------------------------------------------
// WAY 1 · Find each random by position
// time: O(n^2)   space: O(n)
// ---------------------------------------------------------------
function copyRandomBrute(head) {
  const old = [];
  let node = head;

  while (node !== null) {
    old.push(node);
    node = node.next;
  }

  const copies = old.map((original) => ({ value: original.value, next: null, random: null }));

  for (let i = 0; i < old.length; i++) {
    copies[i].next = copies[i + 1] || null;
    const target = old.indexOf(old[i].random); // the slow search
    copies[i].random = copies[target] || null;
  }

  return copies[0] || null;
}

// ---------------------------------------------------------------
// WAY 2 · Map from old to new (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function copyRandomList(head) {
  const copyOf = new Map();
  copyOf.set(null, null); // a link to nothing stays a link to nothing

  // Step 1: make all the copies, without links
  let node = head;

  while (node !== null) {
    copyOf.set(node, { value: node.value, next: null, random: null });
    node = node.next;
  }

  // Step 2: every target exists now, so translate the links
  node = head;

  while (node !== null) {
    const copy = copyOf.get(node);
    copy.next = copyOf.get(node.next);
    copy.random = copyOf.get(node.random);
    //> node: node.value, next: copy.next ? copy.next.value : null, random: copy.random ? copy.random.value : null

    node = node.next;
  }

  return copyOf.get(head);
}

// DRY RUN of copyRandomList   (your own input: npm run dry 138 ...)
//   input: [[7,null],[13,0],[11,2]]
//
//   node | next | random
//   -----|------|-------
//   7    | 13   | null
//   13   | 11   | 7
//   11   | null | 11
//
//   answer: [[7, null], [13, 0], [11, 2]]

// ---------------------------------------------------------------
// WAY 3 · Weave the copies in
// time: O(n)   space: O(1) extra
// ---------------------------------------------------------------
// Put each copy right after its original: a, A, b, B. Then the copy of x is always x.next.
function copyRandomWeave(head) {
  let node = head;

  while (node !== null) {
    node.next = { value: node.value, next: node.next, random: null };
    node = node.next.next;
  }

  node = head;

  while (node !== null) {
    if (node.random !== null) {
      node.next.random = node.random.next;
    }

    node = node.next.next;
  }

  // Pull the two lists apart, which also repairs the original
  const dummy = { next: null };
  let tail = dummy;
  node = head;

  while (node !== null) {
    const copy = node.next;
    tail.next = copy;
    tail = copy;
    node.next = copy.next;
    node = node.next;
  }

  return dummy.next;
}

// COMPARE
//   way                            time     space        right when
//   Find each random by position   O(n^2)   O(n)         say it first
//   Map from old to new            O(n)     O(n)         the default answer
//   Weave the copies in            O(n)     O(1) extra   no Map allowed
//
// REMEMBER
//   Copying something with links: first all nodes, then all links, with a Map old -> new.

module.exports = { copyRandomBrute, copyRandomList, copyRandomWeave };
