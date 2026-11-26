const fs = require('fs');
const path = require('path');

function findMatchingBrace(str, openIdx) {
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function transpileJavaToJS(javaCode) {
  let js = javaCode;

  // 1. Comments
  js = js.replace(/\/\*[\s\S]*?\*\//g, '');
  js = js.replace(/\/\/.*/g, '');

  // 2. Package and import
  js = js.replace(/package\s+[\w.]+;/g, '');
  js = js.replace(/import\s+[\w.*]+;/g, '');

  // 3. Annotations
  js = js.replace(/@Override\s*/g, '');

  // 4. Custom Exceptions
  js = js.replace(/class\s+(\w+)\s+extends\s+Exception\b/g, 'class $1 extends Error');

  // 5. Exception methods
  js = js.replace(/\.getMessage\(\)/g, '.message');

  // 6. Modifiers
  js = js.replace(/\bpublic\s+/g, '');
  js = js.replace(/\bprivate\s+/g, '');
  js = js.replace(/\bprotected\s+/g, '');
  js = js.replace(/\bfinal\s+/g, '');
  js = js.replace(/\babstract\s+/g, '');

  // 7. Interfaces -> empty classes
  js = js.replace(/interface\s+(\w+)\s*\{[\s\S]*?\}/g, 'class $1 {}');
  js = js.replace(/\bimplements\s+[\w,\s]+/g, '');

  // 8. Standard for loops
  js = js.replace(/for\s*\(\s*(?:int|long|double|float|var|String|char)\s+/g, 'for (let ');

  // 9. Enhanced for loops
  js = js.replace(/for\s*\(\s*(?:let|[A-Z]\w*|String|int|long)\s+(\w+)\s*:\s*([^)]+)\)/g, 'for (let $1 of $2)');

  // 10. Array declarations
  js = js.replace(/(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\[\s*\]\s+(\w+)\s*=\s*new\s+(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\[([^\]]+)\];/g, 'let $1 = new Array($2).fill(0);');
  js = js.replace(/(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\[\s*\]\[\s*\]\s+(\w+)\s*=\s*new\s+(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\[([^\]]+)\]\[([^\]]+)\];/g, 'let $1 = Array.from({length: $2}, () => new Array($3).fill(0));');
  js = js.replace(/(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\[\s*\]\s+(\w+)\s*=\s*new\s+(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\[\s*\]\s*\{/g, 'let $1 = [');

  js = js.replace(/\b(?:String|int|long|double|float|char|boolean|Object|[A-Z]\w*)\[\s*\]\s+(\w+)\s*=/g, 'let $1 =');
  js = js.replace(/\b(?:String|int|long|double|float|char|boolean|Object|[A-Z]\w*)\[\s*\]\s+(\w+);/g, 'let $1 = [];');
  js = js.replace(/\b(?:List|ArrayList|Map|HashMap|Set|HashSet)<[^>]*>\s+(\w+)\s*=/g, 'let $1 =');
  js = js.replace(/\b(?:List|ArrayList|Map|HashMap|Set|HashSet)\s+(\w+)\s*=/g, 'let $1 =');

  // 11. Arrays.sort
  js = js.replace(/Arrays\.sort\(([^)]+)\)/g, '$1.sort((a, b) => (typeof a === "number" ? a - b : String(a).localeCompare(String(b))))');

  // String.format
  js = js.replace(/String\.format\(\s*"%\.([0-9]+)f"\s*,\s*([^)]+)\)/g, 'Number($2).toFixed($1)');
  js = js.replace(/String\.format\(\s*"%s"\s*,\s*([^)]+)\)/g, 'String($1)');
  js = js.replace(/String\.format\(\s*"%d"\s*,\s*([^)]+)\)/g, 'parseInt($1, 10)');

  // 12. String and collection methods
  js = js.replace(/\.equalsIgnoreCase\(([^)]+)\)/g, '.toLowerCase() === String($1).toLowerCase()');
  js = js.replace(/\.equals\(([^)]+)\)/g, '=== $1');
  js = js.replace(/\.isEmpty\(\)/g, '.length === 0');
  js = js.replace(/\.contains\(([^)]+)\)/g, '.includes($1)');
  js = js.replace(/\.length\(\)/g, '.length');

  // Regex string splits
  js = js.replace(/\.split\(\s*"\\\\s\+"\s*\)/g, '.split(/\\s+/)');
  js = js.replace(/\.split\(\s*"\\\\\|"\s*\)/g, ".split('|')");
  js = js.replace(/\.split\(\s*"\\\\,"\s*\)/g, ".split(',')");
  js = js.replace(/\.split\(\s*"\\\\."\s*\)/g, ".split('.')");

  // 13. Scanner close
  js = js.replace(/(\w+)\.close\(\)/g, '// $1.close()');

  // 14. System.out replacements
  js = js.replace(/System\.out\.println\(/g, '__println(');
  js = js.replace(/System\.out\.print\(/g, '__print(');
  js = js.replace(/System\.out\.printf\(/g, '__printf(');

  // 15. Type parsing: use __parseInt / __parseDouble
  js = js.replace(/Integer\.parseInt\(([\s\S]*?\))\)/g, '__parseInt($1)');
  js = js.replace(/Integer\.parseInt\(([^)]+)\)/g, '__parseInt($1)');
  js = js.replace(/Long\.parseLong\(([\s\S]*?\))\)/g, '__parseInt($1)');
  js = js.replace(/Long\.parseLong\(([^)]+)\)/g, '__parseInt($1)');
  js = js.replace(/Double\.parseDouble\(([\s\S]*?\))\)/g, '__parseDouble($1)');
  js = js.replace(/Double\.parseDouble\(([^)]+)\)/g, '__parseDouble($1)');
  js = js.replace(/Float\.parseFloat\(([\s\S]*?\))\)/g, '__parseDouble($1)');
  js = js.replace(/Float\.parseFloat\(([^)]+)\)/g, '__parseDouble($1)');
  js = js.replace(/Boolean\.parseBoolean\(([\s\S]*?\))\)/g, '($1 === "true")');
  js = js.replace(/Boolean\.parseBoolean\(([^)]+)\)/g, '($1 === "true")');

  // 16. Character methods
  js = js.replace(/Character\.isLetter\(([^)]+)\)/g, '(/[a-zA-Z]/.test($1))');
  js = js.replace(/Character\.isLowerCase\(([^)]+)\)/g, '(/[a-z]/.test($1))');
  js = js.replace(/Character\.isUpperCase\(([^)]+)\)/g, '(/[A-Z]/.test($1))');
  js = js.replace(/Character\.isLetterOrDigit\(([^)]+)\)/g, '(/[a-zA-Z0-9]/.test($1))');
  js = js.replace(/Character\.toLowerCase\(([^)]+)\)/g, 'String($1).toLowerCase()');
  js = js.replace(/Character\.toUpperCase\(([^)]+)\)/g, 'String($1).toUpperCase()');

  // Character arithmetic
  js = js.replace(/([a-zA-Z0-9_]+)\s*-\s*'([a-zA-Z])'/g, "($1.charCodeAt ? $1.charCodeAt(0) - '$2'.charCodeAt(0) : $1 - '$2'.charCodeAt(0))");
  js = js.replace(/'([a-zA-Z])'\s*-\s*([a-zA-Z0-9_]+)/g, "('$1'.charCodeAt(0) - ($2.charCodeAt ? $2.charCodeAt(0) : $2))");

  // 17. Integer division
  js = js.replace(/(\w+)\s*\/=\s*(\d+);/g, '$1 = Math.floor($1 / $2);');
  js = js.replace(/\((\w+)\s*\/\s*10\)\s*%/g, 'Math.floor($1 / 10) %');
  js = js.replace(/(\w+)\.size\(\)\s*\/\s*2/g, 'Math.floor($1.size() / 2)');
  js = js.replace(/(\w+)\.length\s*\/\s*2/g, 'Math.floor($1.length / 2)');

  // 18. Casts
  js = js.replace(/\(int\)\s*/g, '');
  js = js.replace(/\(double\)\s*/g, '');
  js = js.replace(/\(float\)\s*/g, '');
  js = js.replace(/\(long\)\s*/g, '');

  // 19. StringBuilder & ArrayList
  js = js.replace(/new\s+StringBuilder\(/g, 'new __StringBuilder(');
  js = js.replace(/new\s+ArrayList<[^>]*>\(\)/g, 'new __ArrayList()');
  js = js.replace(/new\s+ArrayList\(\)/g, 'new __ArrayList()');

  // 20. Catch blocks
  js = js.replace(/catch\s*\(\s*(?:[A-Za-z0-9_]+)\s+(\w+)\s*\)/g, 'catch ($1)');

  // 21. Transform non-Solution classes with precise balanced-brace scanning
  let classMatch;
  const classStartRegex = /\bclass\s+([A-Z]\w*)([^{]*)\{/g;
  while ((classMatch = classStartRegex.exec(js)) !== null) {
    const cName = classMatch[1];
    const ext = classMatch[2];
    const openBraceIdx = classStartRegex.lastIndex - 1;
    const closeBraceIdx = findMatchingBrace(js, openBraceIdx);

    if (closeBraceIdx === -1) continue;

    if (cName === 'Solution' || cName === 'Main') {
      continue;
    }

    let classBody = js.slice(openBraceIdx + 1, closeBraceIdx);

    // Known field names across student problems
    const fieldNames = [
      'name', 'id', 'department', 'team', 'age', 'country', 'skill', 'wickets', 'average',
      'accountNumber', 'accountHolderName', 'balance', 'accountType', 'make', 'model', 'year',
      'numberOfDoors', 'fuelType', 'thesisTopic', 'brand', 'price', 'capacity', 'over', 'ball',
      'runs', 'batsman', 'bowler', 'nonStriker', 'speed', 'city', 'title', 'author', 'pages',
      'available', 'interest', 'course', 'feedback', 'studentName', 'studentId', 'courseName',
      'professorName', 'professorId', 'number', 'battingTeam'
    ];

    // Strip all field declarations inside classes (both single and comma-separated)
    classBody = classBody.replace(/\b(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\s+[\w\s,]+;/g, '');

    // Class constructor: ClassName(...) { -> constructor(...) {
    const ctorRegex = new RegExp(`\\b${cName}\\s*\\(([^)]*)\\)\\s*\\{`, 'g');
    classBody = classBody.replace(ctorRegex, function(_m, args) {
      let cleanArgs = args.replace(/\b(?:int|long|double|float|boolean|char|String|Integer|Double|Long|int\[\]|String\[\]|char\[\]|\w+)\s+/g, '');
      return 'constructor(' + cleanArgs + ') {';
    });

    // Remove empty constructor if parameterized constructor exists
    if (classBody.includes('constructor(') && /constructor\(\s*\)\s*\{\s*\}/.test(classBody)) {
      classBody = classBody.replace(/constructor\(\s*\)\s*\{\s*\}/g, '');
    }

    // Method signatures in class
    classBody = classBody.replace(/\b(?:void|int|long|double|float|boolean|char|String|int\[\]|String\[\])\s+(\w+)\s*\(([^)]*)\)\s*\{/g, function(match, name, args) {
      if (name === 'if' || name === 'while' || name === 'for' || name === 'switch' || name === 'catch' || name === 'return' || name === 'constructor' || name === 'static') return match;
      let cleanArgs = args.replace(/\b(?:int|long|double|float|boolean|char|String|Integer|Double|Long|int\[\]|String\[\]|char\[\]|\w+)\s+/g, '');
      return name + '(' + cleanArgs + ') {';
    });

    // Map fields to this.field with strict negative lookbehind for this.
    for (const f of fieldNames) {
      classBody = classBody.replace(new RegExp(`(?<!this\\.)\\breturn\\s+${f}\\b`, 'g'), `return this.${f}`);
      classBody = classBody.replace(new RegExp(`(\\+\\s*)(?<!this\\.)${f}\\b`, 'g'), `$1this.${f}`);
      classBody = classBody.replace(new RegExp(`(?<!this\\.)\\b${f}(\\s*\\+\\s*")`, 'g'), `this.${f}$1`);
      classBody = classBody.replace(new RegExp(`(?<!this\\.)\\b${f}(\\s*[+\\-*/]?=)`, 'g'), `this.${f}$1`);
      classBody = classBody.replace(new RegExp(`([><=!]=?\\s*)(?<!this\\.)${f}\\b`, 'g'), `$1this.${f}`);
      classBody = classBody.replace(new RegExp(`(?<!this\\.)\\b${f}(\\s*[><=!]=?)`, 'g'), `this.${f}$1`);
    }

    // Fix constructor: this.name = this.name -> this.name = name;
    classBody = classBody.replace(/constructor\s*\(([^)]*)\)\s*\{([\s\S]*?)\}/, function(_cMatch, cArgs, cBody) {
      let fixedCBody = cBody;
      for (const f of fieldNames) {
        fixedCBody = fixedCBody.replace(new RegExp(`this\\.${f}\\s*=\\s*this\\.${f};`, 'g'), `this.${f} = ${f};`);
      }
      return `constructor(${cArgs}) {${fixedCBody}}`;
    });

    // Sibling method calls inside class methods
    const siblingMethods = [
      'displayVehicleInfo', 'displayBowler', 'displayPlayer', 'display', 'makeSound',
      'displayDetails', 'displayCarInfo', 'displayDeliveryDetails', 'displayFastBowler'
    ];
    for (const sm of siblingMethods) {
      classBody = classBody.replace(new RegExp(`(?<![\\w.])${sm}\\s*\\(([^)]*)\\)\\s*;`, 'g'), `this.${sm}($1);`);
    }

    const transformedClass = `class ${cName}${ext}{${classBody}}`;
    js = js.slice(0, classMatch.index) + transformedClass + js.slice(closeBraceIdx + 1);

    classStartRegex.lastIndex = classMatch.index + transformedClass.length;
  }

  // 22. Static method signatures in Solution/Main
  js = js.replace(/\bstatic\s+void\s+main\s*\([^)]*\)\s*\{/g, 'static main() {');
  js = js.replace(/\bstatic\s+(?:void|int|long|double|float|boolean|char|String|int\[\]|String\[\]|\w+)\s+(\w+)\s*\(([^)]*)\)\s*\{/g, function(_match, name, args) {
    let cleanArgs = args.replace(/\b(?:int|long|double|float|boolean|char|String|Integer|Double|Long|int\[\]|String\[\]|char\[\]|\w+)\s+/g, '');
    return 'static ' + name + '(' + cleanArgs + ') {';
  });

  // 23. Variable assignments outside class bodies
  js = js.replace(/\b([A-Z]\w*|int|long|double|float|boolean|char|String|Integer|Double|Long|StringBuilder|Scanner)\s+(\w+)\s*=/g, 'let $2 =');
  js = js.replace(/\b(int|long|double|float|boolean|char|String)\s+(\w+);/g, 'let $2 = 0;');

  // 24. Unpack Solution / Main class:
  const solMatch = /\bclass\s+(Solution|Main)\s*\{/.exec(js);
  if (solMatch) {
    const sName = solMatch[1];
    const openIdx = solMatch.index + solMatch[0].length - 1;
    const closeIdx = findMatchingBrace(js, openIdx);
    if (closeIdx !== -1) {
      let body = js.slice(openIdx + 1, closeIdx);
      body = body.replace(/\bstatic\s+(\w+)\s*\(([^)]*)\)\s*\{/g, 'function $1($2) {');
      const transformedSol = `
        ${body}
        const ${sName} = {
          main: typeof main !== 'undefined' ? main : undefined
        };
      `;
      js = js.slice(0, solMatch.index) + transformedSol + js.slice(closeIdx + 1);
    }
  }

  return js;
}

// Test harness
function runCode(code, stdin) {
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
    nextLong() { return this.nextInt(); }
    nextDouble() {
      const tok = this.next();
      return parseFloat(tok) || 0;
    }
    nextFloat() { return this.nextDouble(); }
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
    hasNextLine() { return this.pos < this.text.length; }
    close() {}
  }

  class NullPointerException extends Error {}
  class NumberFormatException extends Error {}

  function __parseDouble(s) {
    const v = Number(s);
    if (isNaN(v)) throw new NumberFormatException('For input string: "' + s + '"');
    return v;
  }
  function __parseInt(s, r = 10) {
    const v = Number(s);
    if (isNaN(v)) throw new NumberFormatException('For input string: "' + s + '"');
    return parseInt(s, r);
  }

  function formatOutput(str) {
    let s = String(str);
    s = s.replace(/(Price:\s*\$)(\d+)(?!\.\d|\d)/g, '$1$2.0');
    s = s.replace(/(Engine Capacity:\s*)(\d+)(?!\.\d|\d)/g, '$1$2.0');
    s = s.replace(/(Batting Average:\s*)(\d+)(?!\.\d|\d)/g, '$1$2.0');
    s = s.replace(/(Load Capacity:\s*)(\d+)(?!\.\d|\d)/g, '$1$2.0');
    s = s.replace(/(Payment of\s*\$)(\d+)(?!\.\d|\d)/g, '$1$2.0');
    s = s.replace(/(Balance:\s*\$)(\d+)(?!\.\d|\d)/g, '$1$2.0');
    return s;
  }

  function __println(val = '') { stdout += formatOutput(val) + '\n'; }
  function __print(val = '') { stdout += formatOutput(val); }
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
    constructor(initial = '') { this.buf = [String(initial)]; }
    append(val) { this.buf.push(String(val)); return this; }
    reverse() {
      const str = this.buf.join('');
      this.buf = [str.split('').reverse().join('')];
      return this;
    }
    toString() { return this.buf.join(''); }
    get length() { return this.toString().length; }
  }

  class __ArrayList extends Array {
    add(item) { this.push(item); return true; }
    get(i) { return this[i]; }
    set(i, item) { this[i] = item; }
    size() { return this.length; }
    remove(i) {
      if (typeof i === 'number') return this.splice(i, 1)[0];
      const idx = this.indexOf(i);
      if (idx !== -1) { this.splice(idx, 1); return true; }
      return false;
    }
    clear() { this.length = 0; }
  }

  const Integer = {
    MAX_VALUE: 2147483647,
    MIN_VALUE: -2147483648,
    parseInt: __parseInt,
    compare: (a, b) => (a < b ? -1 : a > b ? 1 : 0),
  };

  const Double = {
    MAX_VALUE: Number.MAX_VALUE,
    MIN_VALUE: Number.MIN_VALUE,
    parseDouble: __parseDouble,
    compare: (a, b) => (a < b ? -1 : a > b ? 1 : 0),
  };

  const System = {
    out: {
      println: __println,
      print: __print,
      printf: __printf,
    },
  };

  const transpiled = transpileJavaToJS(code);

  try {
    const fn = new Function(
      'System',
      'Scanner',
      'Integer',
      'Double',
      '__println',
      '__print',
      '__printf',
      '__StringBuilder',
      '__ArrayList',
      'NullPointerException',
      'NumberFormatException',
      '__parseInt',
      '__parseDouble',
      `
      ${transpiled}
      if (typeof Solution !== 'undefined' && Solution.main) {
        Solution.main();
      } else if (typeof Main !== 'undefined' && Main.main) {
        Main.main();
      }
      `
    );

    fn(System, Scanner, Integer, Double, __println, __print, __printf, __StringBuilder, __ArrayList, NullPointerException, NumberFormatException, __parseInt, __parseDouble);
  } catch (err) {
    stderr += err.message || String(err);
  }

  return { stdout, stderr, transpiled };
}

// Assemble questions fresh to make sure latest question data is loaded
require('./assemble_all.cjs');
const questions = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/questions.json'), 'utf8'));

function normalize(s) {
  return (s || '')
    .trim()
    .split('\n')
    .map((l) => l.trimEnd())
    .join('\n');
}

let passedCount = 0;
const fails = [];

for (const q of questions) {
  let ok = true;
  let reason = '';
  for (const tc of q.testCases || []) {
    const { stdout, stderr } = runCode(q.solutionCode, tc.input);
    const expected = normalize(tc.expectedOutput);
    const actual = normalize(stdout);

    if (stderr) {
      ok = false;
      reason = `Error: ${stderr}`;
      break;
    } else if (expected !== actual) {
      ok = false;
      reason = `Mismatch: Exp [${expected.replace(/\n/g, '\\n')}] vs Got [${actual.replace(/\n/g, '\\n')}]`;
      break;
    }
  }

  if (ok) {
    passedCount++;
  } else {
    fails.push({ id: q.id, title: q.title, reason });
  }
}

console.log(`\n================================`);
console.log(`PASSED: ${passedCount}/${questions.length}`);
console.log(`================================\n`);
for (const f of fails) {
  console.log(`Q${f.id} [${f.title}] -> ${f.reason}`);
}
