const fs = require('fs');
const path = require('path');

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

function transpileJavaToJS(javaCode) {
  let js = javaCode;

  // 1. Remove comments
  js = js.replace(/\/\*[\s\S]*?\*\//g, '');
  js = js.replace(/\/\/.*/g, '');

  // 2. Remove package and import statements
  js = js.replace(/package\s+[\w.]+;/g, '');
  js = js.replace(/import\s+[\w.*]+;/g, '');

  // 3. Remove annotations like @Override
  js = js.replace(/@Override\s*/g, '');

  // 4. Transform Custom Exception declarations:
  js = js.replace(/class\s+(\w+)\s+extends\s+Exception\b/g, 'class $1 extends Error');

  // 5. Replace reserved JS words used as Java variables:
  js = js.replace(/\bwith\b/g, 'withdrawalAmount');

  // 6. Handle exception methods
  js = js.replace(/\.getMessage\(\)/g, '.message');

  // 7. Remove access modifiers & Java keywords
  js = js.replace(/\bpublic\s+/g, '');
  js = js.replace(/\bprivate\s+/g, '');
  js = js.replace(/\bprotected\s+/g, '');
  js = js.replace(/\bfinal\s+/g, '');
  js = js.replace(/\babstract\s+/g, '');

  // 8. Transform interfaces into empty classes / strip implements
  js = js.replace(/interface\s+(\w+)\s*\{[\s\S]*?\}/g, 'class $1 {}');
  js = js.replace(/\bimplements\s+[\w,\s]+/g, '');

  // 9. Handle standard for loops: for (int i = 0; i < n; i++) -> for (let i = 0; i < n; i++)
  js = js.replace(/for\s*\(\s*(?:int|long|double|float|var|String|char)\s+/g, 'for (let ');

  // 10. Handle enhanced for loops: for (String w : words) -> for (let w of words)
  js = js.replace(/for\s*\(\s*(?:let|[A-Z]\w*|String|int|long)\s+(\w+)\s*:\s*([^)]+)\)/g, 'for (let $1 of $2)');

  // 11. Handle array declarations:
  js = js.replace(/(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\[\s*\]\s+(\w+)\s*=\s*new\s+(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\[([^\]]+)\];/g, 'let $1 = new Array($2).fill(0);');
  js = js.replace(/(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\[\s*\]\[\s*\]\s+(\w+)\s*=\s*new\s+(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\[([^\]]+)\]\[([^\]]+)\];/g, 'let $1 = Array.from({length: $2}, () => new Array($3).fill(0));');
  js = js.replace(/(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\[\s*\]\s+(\w+)\s*=\s*new\s+(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\[\s*\]\s*\{/g, 'let $1 = [');

  // Generic and Array variable declarations:
  js = js.replace(/\b(?:String|int|long|double|float|char|boolean|Object|[A-Z]\w*)\[\s*\]\s+(\w+)\s*=/g, 'let $1 =');
  js = js.replace(/\b(?:String|int|long|double|float|char|boolean|Object|[A-Z]\w*)\[\s*\]\s+(\w+);/g, 'let $1 = [];');
  js = js.replace(/\b(?:List|ArrayList|Map|HashMap|Set|HashSet)<[^>]*>\s+(\w+)\s*=/g, 'let $1 =');
  js = js.replace(/\b(?:List|ArrayList|Map|HashMap|Set|HashSet)\s+(\w+)\s*=/g, 'let $1 =');

  // 12. Arrays.sort(arr)
  js = js.replace(/Arrays\.sort\(([^)]+)\)/g, '$1.sort((a, b) => (typeof a === "number" ? a - b : String(a).localeCompare(String(b))))');

  // String.format
  js = js.replace(/String\.format\(\s*"%\.([0-9]+)f"\s*,\s*([^)]+)\)/g, 'Number($2).toFixed($1)');
  js = js.replace(/String\.format\(\s*"%s"\s*,\s*([^)]+)\)/g, 'String($1)');
  js = js.replace(/String\.format\(\s*"%d"\s*,\s*([^)]+)\)/g, 'parseInt($1, 10)');

  // 13. String and Collection methods:
  js = js.replace(/\.equalsIgnoreCase\(([^)]+)\)/g, '.toLowerCase() === String($1).toLowerCase()');
  js = js.replace(/\.equals\(([^)]+)\)/g, '=== $1');
  js = js.replace(/\.isEmpty\(\)/g, '.length === 0');
  js = js.replace(/\.contains\(([^)]+)\)/g, '.includes($1)');
  js = js.replace(/\.length\(\)/g, '.length');

  // String split with escaped regex patterns
  js = js.replace(/\.split\(\s*"\\\\s\+"\s*\)/g, '.split(/\\s+/)');
  js = js.replace(/\.split\(\s*"\\\\\|"\s*\)/g, ".split('|')");
  js = js.replace(/\.split\(\s*"\\\\,"\s*\)/g, ".split(',')");
  js = js.replace(/\.split\(\s*"\\\\."\s*\)/g, ".split('.')");

  // 14. Scanner methods:
  js = js.replace(/(\w+)\.close\(\)/g, '// $1.close()');

  // 15. System.out replacements:
  js = js.replace(/System\.out\.println\(/g, '__println(');
  js = js.replace(/System\.out\.print\(/g, '__print(');
  js = js.replace(/System\.out\.printf\(/g, '__printf(');

  // 16. Type parsing methods:
  js = js.replace(/Integer\.parseInt\(([\s\S]*?\))\)/g, 'parseInt($1, 10)');
  js = js.replace(/Integer\.parseInt\(([^)]+)\)/g, 'parseInt($1, 10)');
  js = js.replace(/Long\.parseLong\(([\s\S]*?\))\)/g, 'parseInt($1, 10)');
  js = js.replace(/Long\.parseLong\(([^)]+)\)/g, 'parseInt($1, 10)');
  js = js.replace(/Double\.parseDouble\(([\s\S]*?\))\)/g, 'new __JavaDouble($1)');
  js = js.replace(/Double\.parseDouble\(([^)]+)\)/g, 'new __JavaDouble($1)');
  js = js.replace(/Float\.parseFloat\(([\s\S]*?\))\)/g, 'new __JavaDouble($1)');
  js = js.replace(/Float\.parseFloat\(([^)]+)\)/g, 'new __JavaDouble($1)');
  js = js.replace(/Boolean\.parseBoolean\(([\s\S]*?\))\)/g, '($1 === "true")');
  js = js.replace(/Boolean\.parseBoolean\(([^)]+)\)/g, '($1 === "true")');

  // 17. Character methods:
  js = js.replace(/Character\.isLetter\(([^)]+)\)/g, '(/[a-zA-Z]/.test($1))');
  js = js.replace(/Character\.isLowerCase\(([^)]+)\)/g, '(/[a-z]/.test($1))');
  js = js.replace(/Character\.isUpperCase\(([^)]+)\)/g, '(/[A-Z]/.test($1))');
  js = js.replace(/Character\.isLetterOrDigit\(([^)]+)\)/g, '(/[a-zA-Z0-9]/.test($1))');
  js = js.replace(/Character\.toLowerCase\(([^)]+)\)/g, 'String($1).toLowerCase()');
  js = js.replace(/Character\.toUpperCase\(([^)]+)\)/g, 'String($1).toUpperCase()');

  // Character arithmetic:
  js = js.replace(/([a-zA-Z0-9_]+)\s*-\s*'([a-zA-Z])'/g, "($1.charCodeAt ? $1.charCodeAt(0) - '$2'.charCodeAt(0) : $1 - '$2'.charCodeAt(0))");

  // 18. Integer division fixes:
  js = js.replace(/(\w+)\s*\/=\s*(\d+);/g, '$1 = Math.floor($1 / $2);');
  js = js.replace(/\((\w+)\s*\/\s*10\)\s*%/g, 'Math.floor($1 / 10) %');
  js = js.replace(/(\w+)\.size\(\)\s*\/\s*2/g, 'Math.floor($1.size() / 2)');
  js = js.replace(/(\w+)\.length\s*\/\s*2/g, 'Math.floor($1.length / 2)');

  // 19. Math conversions & cast removals:
  js = js.replace(/\(int\)\s*/g, '');
  js = js.replace(/\(double\)\s*/g, '');
  js = js.replace(/\(float\)\s*/g, '');
  js = js.replace(/\(long\)\s*/g, '');

  // 20. StringBuilder & ArrayList
  js = js.replace(/new\s+StringBuilder\(/g, 'new __StringBuilder(');
  js = js.replace(/new\s+ArrayList<[^>]*>\(\)/g, 'new __ArrayList()');
  js = js.replace(/new\s+ArrayList\(\)/g, 'new __ArrayList()');

  // 21. Catch blocks with types: catch (Exception e) -> catch (e)
  js = js.replace(/catch\s*\(\s*(?:[A-Za-z0-9_]+)\s+(\w+)\s*\)/g, 'catch ($1)');

  // 22. Transform non-Solution classes:
  js = js.replace(/class\s+([A-Z]\w*)([^{]*)\{([\s\S]*?\n\})/g, function(full, cName, ext, body) {
    if (cName === 'Solution' || cName === 'Main') return full;

    // Detect fields declared in the class:
    // e.g. String name; or int age; or double price;
    const fields = new Set();
    const fieldDeclRegex = /\b(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\s+(\w+)\s*(?:=\s*[^;]+)?;/g;
    let fm;
    while ((fm = fieldDeclRegex.exec(body)) !== null) {
      if (fm[1] !== 'return' && fm[1] !== 'super') {
        fields.add(fm[1]);
      }
    }

    // Strip field declarations from the class body
    let newBody = body.replace(/\b(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\s+(\w+)\s*(?:=\s*[^;]+)?;/g, '');

    // Constructor transformation: ClassName(...) { -> constructor(...) {
    const ctorRegex = new RegExp(`\\b${cName}\\s*\\(([^)]*)\\)\\s*\\{`, 'g');
    newBody = newBody.replace(ctorRegex, function(_m, args) {
      let cleanArgs = args.replace(/\b(?:int|long|double|float|boolean|char|String|Integer|Double|Long|int\[\]|String\[\]|char\[\]|\w+)\s+/g, '');
      return 'constructor(' + cleanArgs + ') {';
    });

    // Remove empty constructors if parameterized constructor exists
    if (newBody.includes('constructor(') && /constructor\(\s*\)\s*\{\s*\}/.test(newBody)) {
      newBody = newBody.replace(/constructor\(\s*\)\s*\{\s*\}/g, '');
    }

    // Method signatures: void display() { -> display() {
    newBody = newBody.replace(/\b(?:void|int|long|double|float|boolean|char|String|int\[\]|String\[\])\s+(\w+)\s*\(([^)]*)\)\s*\{/g, function(match, name, args) {
      if (name === 'if' || name === 'while' || name === 'for' || name === 'switch' || name === 'catch' || name === 'return' || name === 'constructor' || name === 'static') return match;
      let cleanArgs = args.replace(/\b(?:int|long|double|float|boolean|char|String|Integer|Double|Long|int\[\]|String\[\]|char\[\]|\w+)\s+/g, '');
      return name + '(' + cleanArgs + ') {';
    });

    // Map all fields in methods to this.field
    for (const f of fields) {
      newBody = newBody.replace(new RegExp(`(?<!\\bthis\\.|\\blet\\s+|\\bconst\\s+|\\bvar\\s+)\\b${f}\\b`, 'g'), function(match, offset, str) {
        // Don't prefix if it is constructor param assignment e.g. this.name = name;
        const prevChars = str.slice(Math.max(0, offset - 15), offset);
        if (/this\.\w+\s*=\s*$/.test(prevChars)) return match;
        // Don't prefix constructor argument declarations
        const nextChars = str.slice(offset + f.length, offset + f.length + 10);
        if (/^\s*=\s*/.test(nextChars) && /this\.\w+/.test(prevChars)) return match;
        return `this.${f}`;
      });
    }

    // Common sibling method calls: displayVehicleInfo(); -> this.displayVehicleInfo();
    const siblingMethods = ['displayVehicleInfo', 'displayBowler', 'displayPlayer', 'display', 'makeSound', 'displayDetails', 'displayCarInfo', 'displayDeliveryDetails', 'displayFastBowler'];
    for (const sm of siblingMethods) {
      newBody = newBody.replace(new RegExp(`(?<![\\w.])${sm}\\s*\\(`, 'g'), `this.${sm}(`);
    }

    return `class ${cName}${ext}{${newBody}\n}`;
  });

  // 23. Unpack Solution / Main class:
  if (/\bclass\s+(?:Solution|Main)\b/.test(js)) {
    js = js.replace(/class\s+(Solution|Main)\s*\{([\s\S]*)\}/, function(_full, className, body) {
      // Remove static from main and helper methods
      let transformedBody = body.replace(/\bstatic\s+(\w+)\s*\(([^)]*)\)\s*\{/g, 'function $1($2) {');
      // Also transform variable declarations inside main
      transformedBody = transformedBody.replace(/\b([A-Z]\w*|int|long|double|float|boolean|char|String|Integer|Double|Long|StringBuilder|Scanner)\s+(\w+)\s*=/g, 'let $2 =');
      transformedBody = transformedBody.replace(/\b(int|long|double|float|boolean|char|String)\s+(\w+);/g, 'let $2 = 0;');

      return `
        ${transformedBody}
        const ${className} = {
          main: typeof main !== 'undefined' ? main : undefined
        };
      `;
    });
  }

  return js;
}

// Test runner function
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
      return new JavaDouble(tok);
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

  function __println(val = '') { stdout += String(val) + '\n'; }
  function __print(val = '') { stdout += String(val); }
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

  const transpiled = transpileJavaToJS(code);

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

  return { stdout, stderr };
}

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

console.log(`PASSED: ${passedCount}/${questions.length}`);
for (const f of fails) {
  console.log(`Q${f.id}: ${f.title} -> ${f.reason}`);
}
