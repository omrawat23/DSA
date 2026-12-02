// 8. Loops with async code: for await...of, sequential vs parallel awaits.

const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

// await inside for...of runs one after another (total time = sum of delays).
async function sequential(values) {
  const out = [];
  for (const v of values) out.push(await delay(10, v));
  return out;
}

// Promise.all starts them all at once (total time = the longest delay).
async function parallel(values) {
  return Promise.all(values.map((v) => delay(10, v)));
}

// Gotcha: forEach does NOT wait for async callbacks.
async function forEachDoesNotWait(values) {
  const out = [];
  values.forEach(async (v) => out.push(await delay(10, v)));
  return out.length; // 0: forEach returned before any callback finished
}

// for await...of: loop over an async iterable, such as an async generator or a stream.
async function* ticker(count) {
  for (let i = 1; i <= count; i++) yield delay(5, i);
}

async function collectTicks(count) {
  const out = [];
  for await (const tick of ticker(count)) out.push(tick);
  return out;
}

module.exports = { sequential, parallel, forEachDoesNotWait, collectTicks };

if (require.main === module) {
  (async () => {
    let t = Date.now();
    console.log("sequential:", await sequential([1, 2, 3, 4, 5]), `${Date.now() - t}ms`);
    t = Date.now();
    console.log("parallel:", await parallel([1, 2, 3, 4, 5]), `${Date.now() - t}ms`);
    console.log("forEach waited for:", await forEachDoesNotWait([1, 2, 3]), "items");
    console.log("for await:", await collectTicks(3));
  })();
}
