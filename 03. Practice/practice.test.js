// Tests every way of solving every problem. Run from the DSA folder: npm test
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { problems, copy, sameAnswer } = require("./tools/problems.js");

for (const problem of problems) {
  const ways = Object.entries(require(path.join(__dirname, problem.file)));

  for (const [name, fn] of ways) {
    test(`${problem.lc} ${name}`, () => {
      const compare = (args, expected) => {
        const got = problem.run(fn, copy(args));
        const message = `${JSON.stringify(args)}: got ${JSON.stringify(got)}, expected ${JSON.stringify(expected)}`;
        assert.ok(sameAnswer(problem, got, expected, args), message);
      };

      for (const [args, expected] of problem.cases) {
        compare(args, expected);
      }

      // Every way must agree with the brute force (listed first) on random inputs
      const brute = ways[0][1];
      for (let i = 0; i < 400; i++) {
        const args = problem.random();
        compare(args, problem.run(brute, copy(args)));
      }
    });
  }
}
