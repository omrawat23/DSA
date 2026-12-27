// LeetCode 707 · Linked List Construction (Medium)
// https://leetcode.com/problems/design-linked-list/
// On your AlgoExpert list: number 5
//
// 1. IN PLAIN WORDS
//   Build a list with get(index), addAtHead(value), addAtTail(value), addAtIndex(index, value)
//   and deleteAtIndex(index). get returns -1 for a bad index. addAtIndex at the length appends.
//
// 2. EXAMPLES
//   addAtHead(1), addAtTail(3), addAtIndex(1, 2) gives 1 -> 2 -> 3, then get(1) -> 2
//
// 3. WHY THE FIRST IDEA IS SLOW
//   An array shifts every later item when you insert at the front.
//
// 4. THE PROPERTY
//   If each item only knows its neighbours, inserting changes a few links and shifts nothing.
//   The price: no jumping to an index, you have to walk.
//
// FROM YOUR NOTION
//   in your version Node stored its value in "head", while set() wrote to "value", so an updated
//   node kept its old value. And insert() past the end crashed, because get() returned null.
//   Your doubly linked list (way 3) already made pop() O(1).

// ---------------------------------------------------------------
// WAY 1 · Array inside
// time: front insert O(n), get O(1)   space: O(n)
// ---------------------------------------------------------------
class ArrayList {
  constructor() {
    this.items = [];
  }

  get(index) {
    if (index < 0 || index >= this.items.length) {
      return -1;
    }

    return this.items[index];
  }

  addAtHead(value) {
    this.items.unshift(value); // shifts everything
  }

  addAtTail(value) {
    this.items.push(value);
  }

  addAtIndex(index, value) {
    if (index <= this.items.length) {
      this.items.splice(index, 0, value);
    }
  }

  deleteAtIndex(index) {
    if (index < this.items.length) {
      this.items.splice(index, 1);
    }
  }
}

// ---------------------------------------------------------------
// WAY 2 · Singly linked, dummy head (write this one)
// time: front insert O(1), others O(n)   space: O(n)
// ---------------------------------------------------------------
class LinkedList {
  constructor() {
    // A fake node before the first one. Now every real node HAS a node before it,
    // so inserting or deleting at the front needs no special case
    this.dummy = { value: null, next: null };
    this.length = 0;
  }

  // The node just before the given index
  nodeBefore(index) {
    let node = this.dummy;

    for (let step = 0; step < index; step++) {
      node = node.next;
    }

    return node;
  }

  get(index) {
    if (index < 0 || index >= this.length) {
      return -1;
    }

    return this.nodeBefore(index).next.value;
  }

  addAtHead(value) {
    this.addAtIndex(0, value);
  }

  addAtTail(value) {
    this.addAtIndex(this.length, value);
  }

  addAtIndex(index, value) {
    if (index > this.length) {
      return;
    }

    const before = this.nodeBefore(index);

    // Order matters: hold on to the rest of the list first, then link the new node
    const node = { value: value, next: before.next };
    before.next = node;
    this.length++;
  }

  deleteAtIndex(index) {
    if (index < 0 || index >= this.length) {
      return;
    }

    const before = this.nodeBefore(index);
    before.next = before.next.next; // step over it
    this.length--;
  }
}

// ---------------------------------------------------------------
// WAY 3 · Doubly linked, two dummies
// time: both ends O(1), middle O(n)   space: O(n)
// ---------------------------------------------------------------
class DoublyLinkedList {
  constructor() {
    this.head = { value: null, prev: null, next: null };
    this.tail = { value: null, prev: null, next: null };
    this.head.next = this.tail;
    this.tail.prev = this.head;
    this.length = 0;
  }

  nodeAt(index) {
    // Walk from the nearer end
    if (index < this.length / 2) {
      let node = this.head.next;

      for (let step = 0; step < index; step++) {
        node = node.next;
      }

      return node;
    }

    let node = this.tail;

    for (let step = this.length; step > index; step--) {
      node = node.prev;
    }

    return node;
  }

  insertBefore(next, value) {
    const node = { value: value, prev: next.prev, next: next };
    next.prev.next = node;
    next.prev = node;
    this.length++;
  }

  get(index) {
    if (index < 0 || index >= this.length) {
      return -1;
    }

    return this.nodeAt(index).value;
  }

  addAtHead(value) {
    this.insertBefore(this.head.next, value);
  }

  addAtTail(value) {
    this.insertBefore(this.tail, value);
  }

  addAtIndex(index, value) {
    if (index <= this.length) {
      this.insertBefore(this.nodeAt(index), value);
    }
  }

  deleteAtIndex(index) {
    if (index < 0 || index >= this.length) {
      return;
    }

    const node = this.nodeAt(index);
    node.prev.next = node.next;
    node.next.prev = node.prev;
    this.length--;
  }
}

// COMPARE
//   way                          time                             space   right when
//   Array inside                 front insert O(n), get O(1)      O(n)    comparing the two ideas
//   Singly linked, dummy head    front insert O(1), others O(n)   O(n)    the default answer
//   Doubly linked, two dummies   both ends O(1), middle O(n)      O(n)    you remove from both ends
//
// REMEMBER
//   A dummy node removes the "is it the first one?" cases. Save the rest before you relink.

module.exports = { ArrayList, LinkedList, DoublyLinkedList };
