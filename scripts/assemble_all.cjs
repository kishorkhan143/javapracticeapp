const fs = require('fs');
const path = require('path');

const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'raw_extracted.json'), 'utf8'));

const topicModules = [
  require('./questions/topic1_decision.cjs'),
  require('./questions/topic2_looping.cjs'),
  require('./questions/topic3_arrays1d.cjs'),
  require('./questions/topic4_arrays2d.cjs'),
  require('./questions/topic5_strings.cjs'),
  require('./questions/topic6_recursion.cjs'),
  require('./questions/topic7_class_objects.cjs'),
  require('./questions/topic8_encapsulation.cjs'),
  require('./questions/topic9_inheritance.cjs'),
  require('./questions/topic10_polymorphism.cjs'),
  require('./questions/topic11_abstraction.cjs'),
  require('./questions/topic12_interface.cjs'),
  require('./questions/topic13_exception.cjs')
];

// Merge all topic definitions into one map
const defs = {};
for (const mod of topicModules) {
  for (const [id, val] of Object.entries(mod)) {
    defs[parseInt(id, 10)] = val;
  }
}

// Topic difficulty map
function inferDifficulty(topic, id) {
  if (topic === 'Decision Making') return id > 6 ? 'Medium' : 'Easy';
  if (topic === 'Looping') return (id === 16 || id === 18) ? 'Medium' : 'Easy';
  if (topic === 'Arrays 1D') return (id === 24 || id === 26) ? 'Medium' : 'Easy';
  if (topic === 'Arrays 2D') return (id === 29 || id === 33 || id === 34) ? 'Hard' : 'Medium';
  if (topic === 'Strings') return (id === 43 || id === 45) ? 'Medium' : 'Easy';
  if (topic === 'Recursion') return (id === 51 || id === 52) ? 'Hard' : 'Medium';
  if (topic === 'Class and Objects') return (id === 62 || id === 66) ? 'Medium' : 'Easy';
  if (topic === 'Encapsulation') return (id === 67 || id === 68 || id === 70) ? 'Medium' : 'Easy';
  if (topic === 'Inheritance') return (id === 80 || id === 83) ? 'Hard' : 'Medium';
  if (topic === 'Polymorphism') return (id === 85 || id === 86 || id === 89) ? 'Hard' : 'Medium';
  if (topic === 'Abstraction') return (id === 95 || id === 99) ? 'Hard' : 'Medium';
  if (topic === 'Interface') return (id === 104 || id === 105 || id === 106) ? 'Hard' : 'Medium';
  if (topic === 'Exception Handling') return (id === 111 || id === 114) ? 'Hard' : 'Medium';
  return 'Medium';
}

function cleanTopic(t) {
  t = t.replace(/^Array\s*2D$/i, 'Arrays 2D')
       .replace(/^\]Strings$/i, 'Strings')
       .replace(/^Abstraction$/i, 'Abstraction')
       .trim();
  return t;
}

const finalQuestions = [];
const ambiguitiesReport = [];

for (const q of raw) {
  const id = q.id;
  const def = defs[id] || {};
  const topic = cleanTopic(q.topic);
  const difficulty = inferDifficulty(topic, id);

  // Description
  const description = def.cleanDesc || q.description;

  // Starter code
  let starterCode = def.starterCode;
  if (!starterCode) {
    if (['Class and Objects', 'Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction', 'Interface', 'Exception Handling'].includes(topic)) {
      starterCode = `import java.util.Scanner;\n\n// Write your class definitions here\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        // Read input and implement logic\n    }\n}`;
    } else {
      starterCode = `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Write your solution here\n    }\n}`;
    }
  }

  // Solution code
  const solutionCode = def.solutionCode || q.rawCodeSnippet;

  // Test cases
  const testCases = [];
  let testId = 1;

  // Add samples
  const samples = def.cleanSamples || q.samples.map(s => ({ input: s.input, output: s.output }));
  for (const s of samples) {
    testCases.push({
      id: testId++,
      input: s.input,
      expectedOutput: s.output,
      isSample: true
    });
  }

  // Add extra test cases if available to reach 3-5 test cases
  if (def.extraTestCases && def.extraTestCases.length > 0) {
    for (const extra of def.extraTestCases) {
      if (testCases.length < 5) {
        testCases.push({
          id: testId++,
          input: extra.input,
          expectedOutput: extra.output,
          isSample: false
        });
      }
    }
  }

  // Explanation
  const explanation = def.explanation || `This problem focuses on ${topic}. The program parses input data using Java's Scanner, applies required algorithmic logic, and prints the exact expected format.`;

  // Primary expected output
  const expectedOutput = testCases.length > 0 ? testCases[0].expectedOutput : '';

  if (!def.solutionCode) {
    ambiguitiesReport.push({ id, title: q.title, reason: 'Used raw snippet from PDF' });
  }

  finalQuestions.push({
    id,
    title: q.title,
    topic,
    difficulty,
    description,
    starterCode,
    solutionCode,
    expectedOutput,
    testCases,
    explanation
  });
}

// Sort by ID
finalQuestions.sort((a, b) => a.id - b.id);

// Write to public/questions.json and src/data/questions.json
const publicPath = path.join(__dirname, '../public/questions.json');
const srcPath = path.join(__dirname, '../src/data/questions.json');

fs.writeFileSync(publicPath, JSON.stringify(finalQuestions, null, 2));
fs.writeFileSync(srcPath, JSON.stringify(finalQuestions, null, 2));

console.log('========================================================');
console.log(`TOTAL QUESTIONS PROCESSED: ${finalQuestions.length}`);
console.log('========================================================');
console.log(`Saved to ${publicPath} (${(fs.statSync(publicPath).size / 1024).toFixed(1)} KB)`);
console.log(`Saved to ${srcPath}`);

// Verification checks
let minTestCases = 999;
let maxTestCases = 0;
let missingFields = 0;

for (const q of finalQuestions) {
  if (!q.id || !q.title || !q.topic || !q.difficulty || !q.description || !q.starterCode || !q.solutionCode || !q.explanation || !q.testCases) {
    missingFields++;
  }
  if (q.testCases.length < minTestCases) minTestCases = q.testCases.length;
  if (q.testCases.length > maxTestCases) maxTestCases = q.testCases.length;
}

console.log(`Validation: Missing fields in any question: ${missingFields}`);
console.log(`Test cases per question range: min = ${minTestCases}, max = ${maxTestCases}`);

// Topic breakdown
const topicCounts = {};
for (const q of finalQuestions) {
  topicCounts[q.topic] = (topicCounts[q.topic] || 0) + 1;
}
console.log('Topic breakdown:');
console.table(topicCounts);
