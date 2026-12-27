// LeetCode 739 · Daily Temperatures (Medium)
// https://leetcode.com/problems/daily-temperatures/
//
// 1. IN PLAIN WORDS
//   For each day, how many days until a warmer one? 0 if there is none.
//
// 2. EXAMPLES
//   [73, 74, 75, 71, 69, 72, 76, 73]  -> [1, 1, 4, 2, 1, 1, 0, 0]
//
// 3. WHY THE FIRST IDEA IS SLOW
//   For each day, scan forwards. Many days scan the same stretch.
//
// 4. THE PROPERTY
//   Keep the days that are still waiting. A new day answers every waiting day that is colder. The
//   waiting days are always sorted from warm to cold, so only the most recent ones need checking.
//   That is a "monotonic stack".

// ---------------------------------------------------------------
// WAY 1 · Scan forwards
// time: O(n^2)   space: O(1)
// ---------------------------------------------------------------
function temperaturesBrute(temperatures) {
  const result = [];

  for (let day = 0; day < temperatures.length; day++) {
    let wait = 0;

    for (let later = day + 1; later < temperatures.length; later++) {
      if (temperatures[later] > temperatures[day]) {
        wait = later - day;
        break;
      }
    }

    result.push(wait);
  }

  return result;
}

// ---------------------------------------------------------------
// WAY 2 · Stack of waiting days (write this one)
// time: O(n)   space: O(n)
// ---------------------------------------------------------------
function dailyTemperatures(temperatures) {
  const result = new Array(temperatures.length).fill(0);
  const waiting = []; // indexes, because we need the distance

  for (let day = 0; day < temperatures.length; day++) {
    // Today answers every colder day that is waiting
    while (waiting.length > 0) {
      const lastDay = waiting[waiting.length - 1];

      if (temperatures[lastDay] >= temperatures[day]) {
        break;
      }

      waiting.pop();
      result[lastDay] = day - lastDay;
    }

    waiting.push(day);
    //> day, temperature: temperatures[day], waiting, result
  }

  return result; // whoever still waits keeps 0
}

// DRY RUN of dailyTemperatures   (your own input: npm run dry 739 ...)
//   input: [73,74,75,71,69,72,76,73]
//
//   day | temperature | waiting   | result
//   ----|-------------|-----------|-------------------------
//   0   | 73          | [0]       | [0, 0, 0, 0, 0, 0, 0, 0]
//   1   | 74          | [1]       | [1, 0, 0, 0, 0, 0, 0, 0]
//   2   | 75          | [2]       | [1, 1, 0, 0, 0, 0, 0, 0]
//   3   | 71          | [2, 3]    | [1, 1, 0, 0, 0, 0, 0, 0]
//   4   | 69          | [2, 3, 4] | [1, 1, 0, 0, 0, 0, 0, 0]
//   5   | 72          | [2, 5]    | [1, 1, 0, 2, 1, 0, 0, 0]
//   6   | 76          | [6]       | [1, 1, 4, 2, 1, 1, 0, 0]
//   7   | 73          | [6, 7]    | [1, 1, 4, 2, 1, 1, 0, 0]
//
//   answer: [1, 1, 4, 2, 1, 1, 0, 0]

// COMPARE
//   way                     time     space   right when
//   Scan forwards           O(n^2)   O(1)    say it first
//   Stack of waiting days   O(n)     O(n)    the default answer
//
// REMEMBER
//   "Next bigger one to the right" -> monotonic stack. Each item is pushed and popped once: O(n).

module.exports = { temperaturesBrute, dailyTemperatures };
