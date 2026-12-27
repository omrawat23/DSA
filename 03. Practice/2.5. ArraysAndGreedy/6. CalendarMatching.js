// Calendar Matching (Hard)
// On your AlgoExpert list: number 73
//
// 1. IN PLAIN WORDS
//   Two people each have a list of meetings and working hours. List every free slot of at
//   least the given number of minutes that suits both. Times look like "9:30".
//
// 2. EXAMPLES
//   A busy 9:00-10:30, 12:00-13:00, works 9:00-14:00
//   B busy 10:00-11:30, works 10:00-15:00, 30 minutes  -> 11:30-12:00 and 13:00-14:00
//
// 3. WHY THE FIRST IDEA IS SLOW
//   Checking every minute of the day works, but it's tied to the size of a day.
//
// 4. THE PROPERTY
//   Time outside working hours is just another meeting. Then all meetings of both people form
//   one list: sort it, merge the overlaps, and the gaps are the free slots.

// ---------------------------------------------------------------
// Helpers (used by several ways)
// ---------------------------------------------------------------
function toMinutes(time) {
  const [hours, minutes] = time.split(":");
  return Number(hours) * 60 + Number(minutes);
}

function toTime(total) {
  const hours = Math.floor(total / 60);
  const minutes = String(total % 60).padStart(2, "0"); // 9:05, not 9:5
  return `${hours}:${minutes}`;
}

// ---------------------------------------------------------------
// WAY 1 · Mark every minute
// time: O(1440 * meetings)   space: O(1440)
// ---------------------------------------------------------------
function calendarBrute(meetingsA, hoursA, meetingsB, hoursB, duration) {
  const DAY = 24 * 60;
  const busy = new Array(DAY).fill(false);

  function block(start, end) {
    for (let minute = start; minute < end; minute++) {
      busy[minute] = true;
    }
  }

  for (const [start, end] of [...meetingsA, ...meetingsB]) {
    block(toMinutes(start), toMinutes(end));
  }

  for (const [start, end] of [hoursA, hoursB]) {
    block(0, toMinutes(start));
    block(toMinutes(end), DAY);
  }

  const slots = [];
  let freeSince = null;

  for (let minute = 0; minute <= DAY; minute++) {
    const isFree = minute < DAY && !busy[minute];

    if (isFree && freeSince === null) {
      freeSince = minute;
    }

    if (!isFree && freeSince !== null) {
      if (minute - freeSince >= duration) {
        slots.push([toTime(freeSince), toTime(minute)]);
      }

      freeSince = null;
    }
  }

  return slots;
}

// ---------------------------------------------------------------
// WAY 2 · Merge the meetings (write this one)
// time: O(m log m)   space: O(m)
// ---------------------------------------------------------------
function calendar(meetingsA, hoursA, meetingsB, hoursB, duration) {
  // Step 1: one list in minutes. "Not working" becomes a meeting too
  const busy = [];

  for (const [start, end] of [...meetingsA, ...meetingsB]) {
    busy.push([toMinutes(start), toMinutes(end)]);
  }

  for (const [start, end] of [hoursA, hoursB]) {
    busy.push([0, toMinutes(start)]);
    busy.push([toMinutes(end), 24 * 60]);
  }

  // Step 2: sort by start time
  busy.sort((a, b) => a[0] - b[0]);

  // Step 3: walk along, remembering when both are free again
  const slots = [];
  let busyUntil = 0;

  for (const [start, end] of busy) {
    const gap = start - busyUntil;
    //> meeting: [toTime(start), toTime(end)], busyUntil: toTime(busyUntil), gap

    if (gap >= duration) {
      slots.push([toTime(busyUntil), toTime(start)]);
    }

    // max, because a short meeting may lie inside a longer one
    busyUntil = Math.max(busyUntil, end);
  }

  return slots;
}

// DRY RUN of calendar   (your own input: npm run dry calendar-matching ...)
//   input: [["9:00","10:30"],["12:00","13:00"]], ["9:00","14:00"], [["10:00","11:30"]], ["10:00","15:00"], 30
//
//   meeting        | busyUntil | gap
//   ---------------|-----------|-----
//   [0:00, 9:00]   | 0:00      | 0
//   [0:00, 10:00]  | 9:00      | -540
//   [9:00, 10:30]  | 10:00     | -60
//   [10:00, 11:30] | 10:30     | -30
//   [12:00, 13:00] | 11:30     | 30
//   [14:00, 24:00] | 13:00     | 60
//   [15:00, 24:00] | 24:00     | -540
//
//   answer: [[11:30, 12:00], [13:00, 14:00]]

// COMPARE
//   way                  time                 space     right when
//   Mark every minute    O(1440 * meetings)   O(1440)   simple and safe
//   Merge the meetings   O(m log m)           O(m)      the default answer
//
// REMEMBER
//   Intervals: sort by start, carry the latest end. A gap is free time, an overlap is a merge.

module.exports = { calendarBrute, calendar };
