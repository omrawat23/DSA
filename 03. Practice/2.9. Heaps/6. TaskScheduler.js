// LeetCode 621 · Task Scheduler (Medium)
// https://leetcode.com/problems/task-scheduler/
//
// 1. IN PLAIN WORDS
//   Each task takes 1 unit. Between two equal tasks there must be at least n units. What's the shortest
//   total time, including waiting?
//
// 2. EXAMPLES
//   ["A", "A", "A", "B", "B", "B"], 2  -> 8   A B _ A B _ A B
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Simulating unit by unit and scanning for the best allowed task.
//
// 4. THE PROPERTY
//   The most frequent task decides. Its copies form a frame: max - 1 gaps of size n + 1, then the
//   last row. Other tasks fill the gaps. If they don't fit, nobody ever waits, and the answer is
//   simply the number of tasks.

// ---------------------------------------------------------------
// WAY 1 · Simulate, most frequent first
// time: O(time * 26)   space: O(26)
// ---------------------------------------------------------------
function schedulerSimulate(tasks, n) {
  const left = new Map(); // task -> copies left

  for (const task of tasks) {
    const count = left.get(task) || 0;
    left.set(task, count + 1);
  }

  const allowedAt = new Map(); // task -> first time it may run again
  let time = 0;
  let done = 0;

  while (done < tasks.length) {
    let choice = null;

    for (const [task, count] of left) {
      const isReady = (allowedAt.get(task) || 0) <= time;

      if (count > 0 && isReady && (choice === null || count > left.get(choice))) {
        choice = task;
      }
    }

    if (choice !== null) {
      left.set(choice, left.get(choice) - 1);
      allowedAt.set(choice, time + n + 1);
      done++;
    }

    time++; // also passes when everyone has to wait
  }

  return time;
}

// ---------------------------------------------------------------
// WAY 2 · Formula (write this one)
// time: O(tasks)   space: O(26)
// ---------------------------------------------------------------
function leastInterval(tasks, n) {
  // Step 1: the highest count, and how many tasks share it
  const count = new Map();
  let max = 0;

  for (const task of tasks) {
    const newCount = (count.get(task) || 0) + 1;
    count.set(task, newCount);
    max = Math.max(max, newCount);
  }

  let tasksWithMax = 0;

  for (const times of count.values()) {
    if (times === max) {
      tasksWithMax++;
    }
  }

  // Step 2: full rows of n + 1, plus the last row
  const frame = (max - 1) * (n + 1) + tasksWithMax;
  //> max, tasksWithMax, frame, tasks: tasks.length

  // Step 3: with many different tasks the frame overflows, but then there are no gaps
  return Math.max(frame, tasks.length);
}

// DRY RUN of leastInterval   (your own input: npm run dry 621 ...)
//   input: ["A","A","A","B","B","B"], 2
//
//   max | tasksWithMax | frame | tasks
//   ----|--------------|-------|------
//   3   | 2            | 8     | 6
//
//   answer: 8

// COMPARE
//   way                             time           space   right when
//   Simulate, most frequent first   O(time * 26)   O(26)   easy to believe
//   Formula                         O(tasks)       O(26)   the default answer
//
// REMEMBER
//   Draw rows of length n + 1. The most frequent task starts each row.

module.exports = { schedulerSimulate, leastInterval };
