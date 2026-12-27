// Task Scheduler With Dependencies (Medium)
//
// 1. IN PLAIN WORDS
//   tasks maps each name to the names it depends on. Return groups: everything in one group can run at
//   the same time, and each group only needs earlier groups. Return [] if there is a cycle.
//
// 2. EXAMPLES
//   { deploy: ["build"], build: ["install"], test: ["build"], install: [] }
//   -> [["install"], ["build"], ["deploy", "test"]]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Scanning all the tasks each round to see who is ready.
//
// 4. THE PROPERTY
//   Topological sort with a count of open dependencies. Everyone who is free at the same moment forms
//   one group: BFS level by level.

// ---------------------------------------------------------------
// WAY 1 · Scan every round
// time: O(n^2 * dependencies)   space: O(n)
// ---------------------------------------------------------------
function batchesBrute(tasks) {
  const names = Object.keys(tasks);
  const done = [];
  const groups = [];

  while (done.length < names.length) {
    const ready = names.filter((name) => {
      return !done.includes(name) && tasks[name].every((needed) => done.includes(needed));
    });

    if (ready.length === 0) {
      return [];
    }

    groups.push(ready);
    done.push(...ready);
  }

  return groups;
}

// ---------------------------------------------------------------
// WAY 2 · Kahn, level by level (write this one)
// time: O(tasks + dependencies)   space: O(tasks + dependencies)
// ---------------------------------------------------------------
function taskBatches(tasks) {
  const names = Object.keys(tasks);
  const waitingFor = new Map(); // task -> number of open dependencies
  const unlocks = new Map(); // task -> tasks that wait for it

  // Step 1: read the arrows in both useful forms
  for (const name of names) {
    waitingFor.set(name, tasks[name].length);
    unlocks.set(name, []);
  }

  for (const name of names) {
    for (const needed of tasks[name]) {
      unlocks.get(needed).push(name);
    }
  }

  // Step 2: the first group needs nothing
  let group = names.filter((name) => waitingFor.get(name) === 0);
  const groups = [];
  let done = 0;

  while (group.length > 0) {
    groups.push(group);
    done += group.length;
    const nextGroup = [];

    // Step 3: finish the whole group, and see who becomes free
    for (const name of group) {
      for (const next of unlocks.get(name)) {
        const left = waitingFor.get(next) - 1;
        waitingFor.set(next, left);

        if (left === 0) {
          nextGroup.push(next);
        }
      }
    }
    //> group, freesUp: nextGroup, done

    group = nextGroup;
  }

  // Step 4: someone never became free, so there is a cycle
  if (done < names.length) {
    return [];
  }

  return groups;
}

// DRY RUN of taskBatches   (your own input: npm run dry task-batches ...)
//   input: {"deploy":["build"],"build":["install"],"test":["build"],"install":[]}
//
//   group          | freesUp        | done
//   ---------------|----------------|-----
//   [install]      | [build]        | 1
//   [build]        | [deploy, test] | 2
//   [deploy, test] | []             | 4
//
//   answer: [[install], [build], [deploy, test]]

// COMPARE
//   way                    time                      space                     right when
//   Scan every round       O(n^2 * dependencies)     O(n)                      say it first
//   Kahn, level by level   O(tasks + dependencies)   O(tasks + dependencies)   the default answer
//
// FOLLOW-UPS
//   One flat order instead of groups: groups.flat().
//
// REMEMBER
//   Levels of a topological sort = what can run in parallel.

module.exports = { batchesBrute, taskBatches };
