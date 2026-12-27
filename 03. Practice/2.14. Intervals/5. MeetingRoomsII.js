// LeetCode 253 · Meeting Rooms II (Medium)
// https://leetcode.com/problems/meeting-rooms-ii/
//
// 1. IN PLAIN WORDS
//   How many rooms are needed so that all meetings can take place?
//
// 2. EXAMPLES
//   [[0, 30], [5, 10], [15, 20]]  -> 2
//   [[7, 10], [2, 4]]             -> 1
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each meeting, counting how many others are running when it starts.
//
// 4. THE PROPERTY
//   Rooms needed = the most meetings at one moment. Only two events change that number: a start (+1) and
//   an end (-1). So sort starts and ends separately, and walk through time.

// ---------------------------------------------------------------
// WAY 1 · Count at every start
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function roomsBrute(meetings) {
  let most = 0;

  // The busiest moment always begins with the start of some meeting
  for (const [moment] of meetings) {
    let running = 0;

    for (const [start, end] of meetings) {
      if (start <= moment && moment < end) {
        running++;
      }
    }

    most = Math.max(most, running);
  }

  return most;
}

// ---------------------------------------------------------------
// WAY 2 · Heap of end times
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
// The item that compare puts first is always on top (see 2.9. Heaps/1. MinHeap.js)
class Heap {
  constructor(compare) {
    this.compare = compare;
    this.items = [];
  }

  size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  swap(i, j) {
    const temp = this.items[i];
    this.items[i] = this.items[j];
    this.items[j] = temp;
  }

  push(item) {
    this.items.push(item);
    let child = this.items.length - 1;

    while (child > 0) {
      const parent = Math.floor((child - 1) / 2);

      if (this.compare(this.items[parent], this.items[child]) <= 0) {
        return;
      }

      this.swap(parent, child);
      child = parent;
    }
  }

  pop() {
    const top = this.items[0];
    const last = this.items.pop();

    if (this.items.length === 0) {
      return top;
    }

    this.items[0] = last;
    let parent = 0;

    while (true) {
      const left = 2 * parent + 1;
      const right = 2 * parent + 2;
      let first = parent;

      if (left < this.items.length && this.compare(this.items[left], this.items[first]) < 0) {
        first = left;
      }

      if (right < this.items.length && this.compare(this.items[right], this.items[first]) < 0) {
        first = right;
      }

      if (first === parent) {
        return top;
      }

      this.swap(parent, first);
      parent = first;
    }
  }
}

function roomsHeap(meetings) {
  const sorted = [...meetings];
  sorted.sort((a, b) => a[0] - b[0]);
  const ends = new Heap((a, b) => a - b); // one entry per room

  for (const [start, end] of sorted) {
    // The room that gets free first: free already? Use it again
    if (ends.size() > 0 && ends.peek() <= start) {
      ends.pop();
    }

    ends.push(end);
  }

  return ends.size();
}

// ---------------------------------------------------------------
// WAY 3 · Walk through starts and ends (write this one)
// time: O(n log n)   space: O(n)
// ---------------------------------------------------------------
function minMeetingRooms(meetings) {
  const starts = meetings.map((meeting) => meeting[0]);
  const ends = meetings.map((meeting) => meeting[1]);
  starts.sort((a, b) => a - b);
  ends.sort((a, b) => a - b);

  let nextEnd = 0;
  let running = 0;
  let most = 0;

  for (const start of starts) {
    // Meetings that are over give their room back. <= because back to back is fine
    while (ends[nextEnd] <= start) {
      running--;
      nextEnd++;
    }

    running++;
    most = Math.max(most, running);
    //> start, running, most
  }

  return most;
}

// DRY RUN of minMeetingRooms   (your own input: npm run dry 253 ...)
//   input: [[0,30],[5,10],[15,20]]
//
//   start | running | most
//   ------|---------|-----
//   0     | 1       | 1
//   5     | 2       | 2
//   15    | 2       | 2
//
//   answer: 2

// COMPARE
//   way                            time         space   right when
//   Count at every start           O(n^2)       O(1)    say it first
//   Heap of end times              O(n log n)   O(n)    you must say WHICH room
//   Walk through starts and ends   O(n log n)   O(n)    the default answer
//
// REMEMBER
//   Most at the same time -> +1 at a start, -1 at an end, walk through time.

module.exports = { roomsBrute, roomsHeap, minMeetingRooms };
