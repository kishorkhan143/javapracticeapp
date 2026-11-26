const questions = require('../public/questions.json');
const { runJavaCode } = require('./test_runner.cjs');

function normalize(str) {
  if (!str) return '';
  return str.replace(/\r\n/g, '\n').trimEnd();
}

console.log('Testing Reference Solutions on the In-Browser Execution Engine:');
const testQIds = [1, 2, 11, 21, 47]; // Decision Making, Looping, Arrays 1D, Recursion
let allPassed = true;

for (const id of testQIds) {
  const q = questions.find(item => item.id === id);
  console.log(`\n--- Testing Q${q.id}: ${q.title} (${q.topic}) ---`);
  let passedCount = 0;

  for (let i = 0; i < q.testCases.length; i++) {
    const tc = q.testCases[i];
    const res = runJavaCode(q.solutionCode, tc.input);
    const actual = normalize(res.stdout);
    const expected = normalize(tc.expectedOutput);
    const pass = actual === expected;

    if (pass) {
      passedCount++;
      console.log(`  Test Case ${tc.id}: PASS`);
    } else {
      allPassed = false;
      console.log(`  Test Case ${tc.id}: FAIL`);
      console.log(`    Input: ${JSON.stringify(tc.input)}`);
      console.log(`    Expected: ${JSON.stringify(expected)}`);
      console.log(`    Actual:   ${JSON.stringify(actual)}`);
      if (res.stderr) console.log(`    Stderr:   ${res.stderr}`);
    }
  }
  console.log(`  Summary: ${passedCount}/${q.testCases.length} passed`);
}

// Deliberately wrong solution on Q1
console.log('\n--- Testing DELIBERATELY WRONG solution on Q1 ---');
const wrongCode = `import java.util.Scanner;
public class Solution {
    public static void main(String[] args) {
        System.out.println("Completely wrong output!");
    }
}`;
const q1 = questions[0];
let wrongPassedCount = 0;
for (const tc of q1.testCases) {
  const res = runJavaCode(wrongCode, tc.input);
  const actual = normalize(res.stdout);
  const expected = normalize(tc.expectedOutput);
  if (actual === expected) wrongPassedCount++;
}
console.log(`Wrong solution passed: ${wrongPassedCount}/${q1.testCases.length} (Expected: 0)`);
if (wrongPassedCount === 0) {
  console.log('CONFIRMED: Deliberately wrong solution correctly FAILS all test cases!');
} else {
  console.log('ERROR: Deliberately wrong solution passed unexpectedly!');
}
