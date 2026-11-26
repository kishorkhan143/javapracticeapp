const fs = require('fs');
const path = require('path');

const questions = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/questions.json'), 'utf8'));

const targetIds = [26, 29, 31, 40, 41, 42, 44, 45, 96, 98, 109];

for (const id of targetIds) {
  const q = questions.find(x => x.id === id);
  console.log(`\n=================== Q${id}: ${q.title} ===================`);
  console.log('--- SOLUTION CODE ---');
  console.log(q.solutionCode);
  console.log('--- TEST CASE 1 ---');
  console.log('Input:', JSON.stringify(q.testCases[0]?.input));
  console.log('Expected:', JSON.stringify(q.testCases[0]?.expectedOutput));
}
