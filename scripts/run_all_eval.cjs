const fs = require('fs');
const path = require('path');
const { transpileJavaToJS } = require('./java_transpiler.cjs');

const questions = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/questions.json'), 'utf8'));

function formatDouble(n) {
  let s = String(n);
  if (!s.includes('.') && !s.includes('e') && !s.includes('E') && !isNaN(n)) return s + '.0';
  return s;
}

class JavaDouble {
  constructor(val) { this.val = Number(val); }
  valueOf() { return this.val; }
  [Symbol.toPrimitive](hint) {
    if (hint === 'number') return this.val;
    return formatDouble(this.val);
  }
}

function runJavaCode(javaCode, stdin = '') {
  let stdout = '';
  let stderr = '';

  class Scanner {
    constructor() {
      this.text = String(stdin || '');
      this.pos = 0;
    }

    _skipWhitespace() {
      while (this.pos < this.text.length && /\s/.test(this.text[this.pos])) {
        this.pos++;
      }
    }

    next() {
      this._skipWhitespace();
      if (this.pos >= this.text.length) return '';
      const start = this.pos;
      while (this.pos < this.text.length && !/\s/.test(this.text[this.pos])) {
        this.pos++;
      }
      return this.text.slice(start, this.pos);
    }

    nextInt() {
      const tok = this.next();
      return parseInt(tok, 10) || 0;
    }

    nextLong() {
      return this.nextInt();
    }

    nextDouble() {
      const tok = this.next();
      return new JavaDouble(tok);
    }

    nextFloat() {
      return this.nextDouble();
    }

    nextLine() {
      if (this.pos >= this.text.length) return '';
      let end = this.text.indexOf('\n', this.pos);
      let result = '';
      if (end === -1) {
        result = this.text.slice(this.pos);
        this.pos = this.text.length;
      } else {
        result = this.text.slice(this.pos, end);
        this.pos = end + 1;
      }
      return result.replace(/\r$/, '');
    }

    hasNext() {
      const saved = this.pos;
      this._skipWhitespace();
      const has = this.pos < this.text.length;
      this.pos = saved;
      return has;
    }

    hasNextInt() {
      const saved = this.pos;
      const tok = this.next();
      this.pos = saved;
      return tok !== '' && !isNaN(parseInt(tok, 10));
    }

    hasNextDouble() {
      const saved = this.pos;
      const tok = this.next();
      this.pos = saved;
      return tok !== '' && !isNaN(parseFloat(tok));
    }

    hasNextLine() {
      return this.pos < this.text.length;
    }

    close() {}
  }

  function __println(val = '') {
    stdout += String(val) + '\n';
  }
  function __print(val = '') {
    stdout += String(val);
  }
  function __printf(fmt, ...args) {
    let argIdx = 0;
    const formatted = fmt.replace(/%(-?\d+)?(\.\d+)?([sdfn%])/g, (_m, width, prec, type) => {
      if (type === '%') return '%';
      if (type === 'n') return '\n';
      const val = args[argIdx++];
      if (type === 'f') {
        const p = prec ? parseInt(prec.slice(1), 10) : 6;
        let s = Number(val).toFixed(p);
        if (width) {
          const w = parseInt(width, 10);
          if (w < 0) s = s.padEnd(Math.abs(w));
          else s = s.padStart(w);
        }
        return s;
      }
      if (type === 'd') {
        let s = String(parseInt(val, 10) || 0);
        if (width) {
          const w = parseInt(width, 10);
          if (w < 0) s = s.padEnd(Math.abs(w));
          else s = s.padStart(w);
        }
        return s;
      }
      if (type === 's') {
        let s = String(val !== undefined ? val : '');
        if (width) {
          const w = parseInt(width, 10);
          if (w < 0) s = s.padEnd(Math.abs(w));
          else s = s.padStart(w);
        }
        return s;
      }
      return String(val);
    });
    stdout += formatted;
  }

  class __StringBuilder {
    constructor(initial = '') {
      this.buf = [String(initial)];
    }
    append(val) {
      this.buf.push(String(val));
      return this;
    }
    reverse() {
      const str = this.buf.join('');
      this.buf = [str.split('').reverse().join('')];
      return this;
    }
    toString() {
      return this.buf.join('');
    }
    get length() {
      return this.toString().length;
    }
  }

  class __ArrayList extends Array {
    add(item) {
      this.push(item);
      return true;
    }
    get(i) {
      return this[i];
    }
    set(i, item) {
      this[i] = item;
    }
    size() {
      return this.length;
    }
    remove(i) {
      if (typeof i === 'number') {
        return this.splice(i, 1)[0];
      }
      const idx = this.indexOf(i);
      if (idx !== -1) {
        this.splice(idx, 1);
        return true;
      }
      return false;
    }
    clear() {
      this.length = 0;
    }
  }

  const Integer = {
    MAX_VALUE: 2147483647,
    MIN_VALUE: -2147483648,
    parseInt: (s, radix = 10) => parseInt(s, radix),
    compare: (a, b) => (a < b ? -1 : a > b ? 1 : 0),
  };

  const Double = {
    MAX_VALUE: Number.MAX_VALUE,
    MIN_VALUE: Number.MIN_VALUE,
    parseDouble: (s) => new JavaDouble(s),
    compare: (a, b) => (a < b ? -1 : a > b ? 1 : 0),
  };

  const System = {
    out: {
      println: __println,
      print: __print,
      printf: __printf,
    },
  };

  const transpiled = transpileJavaToJS(javaCode);

  try {
    const fn = new Function(
      'System',
      'Scanner',
      'Integer',
      'Double',
      '__JavaDouble',
      '__println',
      '__print',
      '__printf',
      '__StringBuilder',
      '__ArrayList',
      `
      ${transpiled}
      if (typeof Solution !== 'undefined' && Solution.main) {
        Solution.main();
      } else if (typeof Main !== 'undefined' && Main.main) {
        Main.main();
      }
      `
    );

    fn(System, Scanner, Integer, Double, JavaDouble, __println, __print, __printf, __StringBuilder, __ArrayList);
  } catch (err) {
    stderr += err.message || String(err);
  }

  return { stdout, stderr, transpiled };
}

function normalize(s) {
  return (s || '')
    .trim()
    .split('\n')
    .map((l) => l.trimEnd())
    .join('\n');
}

let totalPassed = 0;
const failures = [];

for (const q of questions) {
  let qPassed = 0;
  const tests = q.testCases || [];
  let firstFailReason = '';

  for (let i = 0; i < tests.length; i++) {
    const tc = tests[i];
    const { stdout, stderr, transpiled } = runJavaCode(q.solutionCode, tc.input);
    const expected = normalize(tc.expectedOutput);
    const actual = normalize(stdout);

    if (stderr) {
      firstFailReason = `Runtime/Syntax Error: ${stderr}`;
      break;
    } else if (expected === actual) {
      qPassed++;
    } else {
      firstFailReason = `Mismatch: Expected [${expected.replace(/\n/g, '\\n')}] but got [${actual.replace(/\n/g, '\\n')}]`;
      break;
    }
  }

  if (qPassed === tests.length && tests.length > 0) {
    totalPassed++;
  } else {
    failures.push({
      id: q.id,
      title: q.title,
      topic: q.topic,
      passed: `${qPassed}/${tests.length}`,
      reason: firstFailReason
    });
  }
}

console.log(`\n================================`);
console.log(`TOTAL QUESTIONS: ${questions.length}`);
console.log(`ALL TEST CASES PASSED: ${totalPassed}/${questions.length}`);
console.log(`================================\n`);

if (failures.length > 0) {
  console.log(`FAILURES (${failures.length}):`);
  for (const f of failures) {
    console.log(`Q${f.id} [${f.topic}] ${f.title}: ${f.passed} passed. Reason: ${f.reason}`);
  }
}
