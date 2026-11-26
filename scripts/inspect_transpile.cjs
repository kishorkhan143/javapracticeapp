const fs = require('fs');
const path = require('path');
const { transpileJavaToJS } = require('./java_transpiler.cjs');

const questions = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/questions.json'), 'utf8'));

function inspectQ(id) {
  const q = questions.find(x => x.id === id);
  console.log(`\n=================== Q${id}: ${q.title} ===================`);
  console.log('--- SOLUTION CODE ---');
  console.log(q.solutionCode);
  console.log('--- TRANSPILED JS ---');
  console.log(transpileJavaToJS(q.solutionCode));
}

inspectQ(55);
inspectQ(57);
inspectQ(88);
