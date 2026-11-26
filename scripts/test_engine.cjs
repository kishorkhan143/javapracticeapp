// Standalone tester for our client-side Java AST / execution engine
const questions = require('../public/questions.json');

// Let's create a robust Java execution interpreter for JavaScript / Web Worker
class JavaInterpreter {
  constructor(code, input = '') {
    this.code = code;
    this.rawInput = input;
    this.stdinTokens = this.tokenizeInput(input);
    this.tokenIdx = 0;
    this.stdinLines = input.split(/\r?\n/);
    this.lineIdx = 0;
    this.stdout = [];
    this.stderr = [];
  }

  tokenizeInput(str) {
    if (!str) return [];
    return str.trim().split(/\s+/).filter(Boolean);
  }

  // Basic transpilation / execution environment
  run() {
    // We will build the full worker, but let's test specific questions
    return { stdout: this.stdout.join(''), stderr: this.stderr.join('') };
  }
}

console.log('Testing questions loading...');
console.log(`Loaded ${questions.length} questions from public/questions.json.`);
const sampleQ1 = questions[0];
console.log('Q1 Title:', sampleQ1.title);
console.log('Q1 Test Cases:', sampleQ1.testCases.length);
