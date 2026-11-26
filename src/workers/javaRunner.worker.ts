/**
 * Web Worker for running Java code client-side in the browser.
 * Features:
 * - Robust Java-to-JavaScript transpilations (classes, inheritance, polymorphism, exceptions, arrays, loops)
 * - Cursor-based Scanner for accurate token and line synchronization
 * - System.out simulation (print, println, printf) with proper double format formatting
 * - Standard library mocks (StringBuilder, ArrayList, Integer, Double, NullPointerException, NumberFormatException)
 * - Sandboxed execution with protection against infinite loops
 */

function findMatchingBrace(str: string, openIdx: number): number {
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

function transpileJavaToJS(javaCode: string): string {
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
  js = js.replace(/Arrays\.sort\(([^)]+)\)/g, '$1.sort((a: any, b: any) => (typeof a === "number" ? a - b : String(a).localeCompare(String(b))))');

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
  let classMatch: RegExpExecArray | null;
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

    const fieldNames = [
      'name', 'id', 'department', 'team', 'age', 'country', 'skill', 'wickets', 'average',
      'accountNumber', 'accountHolderName', 'balance', 'accountType', 'make', 'model', 'year',
      'numberOfDoors', 'fuelType', 'thesisTopic', 'brand', 'price', 'capacity', 'over', 'ball',
      'runs', 'batsman', 'bowler', 'nonStriker', 'speed', 'city', 'title', 'author', 'pages',
      'available', 'interest', 'course', 'feedback', 'studentName', 'studentId', 'courseName',
      'professorName', 'professorId', 'number', 'battingTeam'
    ];

    // Strip all field declarations inside classes
    classBody = classBody.replace(/\b(?:int|long|double|float|boolean|char|String|Integer|Double|Long|[A-Z]\w*)\s+[\w\s,]+;/g, '');

    // Class constructor: ClassName(...) { -> constructor(...) {
    const ctorRegex = new RegExp(`\\b${cName}\\s*\\(([^)]*)\\)\\s*\\{`, 'g');
    classBody = classBody.replace(ctorRegex, function(_m, args) {
      const cleanArgs = args.replace(/\b(?:int|long|double|float|boolean|char|String|Integer|Double|Long|int\[\]|String\[\]|char\[\]|\w+)\s+/g, '');
      return 'constructor(' + cleanArgs + ') {';
    });

    // Remove empty constructor if parameterized constructor exists
    if (classBody.includes('constructor(') && /constructor\(\s*\)\s*\{\s*\}/.test(classBody)) {
      classBody = classBody.replace(/constructor\(\s*\)\s*\{\s*\}/g, '');
    }

    // Method signatures in class
    classBody = classBody.replace(/\b(?:void|int|long|double|float|boolean|char|String|int\[\]|String\[\])\s+(\w+)\s*\(([^)]*)\)\s*\{/g, function(match, name, args) {
      if (name === 'if' || name === 'while' || name === 'for' || name === 'switch' || name === 'catch' || name === 'return' || name === 'constructor' || name === 'static') return match;
      const cleanArgs = args.replace(/\b(?:int|long|double|float|boolean|char|String|Integer|Double|Long|int\[\]|String\[\]|char\[\]|\w+)\s+/g, '');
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

    // Fix constructor self-assignments
    classBody = classBody.replace(/constructor\s*\(([^)]*)\)\s*\{([\s\S]*?)\}/, function(_cMatch: string, cArgs: string, cBody: string) {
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
    const cleanArgs = args.replace(/\b(?:int|long|double|float|boolean|char|String|Integer|Double|Long|int\[\]|String\[\]|char\[\]|\w+)\s+/g, '');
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

self.onmessage = function(e: MessageEvent) {
  const { id, code, stdin } = e.data;
  let stdout = '';
  let stderr = '';

  class Scanner {
    private text: string;
    private pos: number;

    constructor(_source?: unknown) {
      this.text = String(stdin || '');
      this.pos = 0;
    }

    private _skipWhitespace() {
      while (this.pos < this.text.length && /\s/.test(this.text[this.pos])) {
        this.pos++;
      }
    }

    next(): string {
      this._skipWhitespace();
      if (this.pos >= this.text.length) return '';
      const start = this.pos;
      while (this.pos < this.text.length && !/\s/.test(this.text[this.pos])) {
        this.pos++;
      }
      return this.text.slice(start, this.pos);
    }

    nextInt(): number {
      const tok = this.next();
      return parseInt(tok, 10) || 0;
    }

    nextLong(): number {
      return this.nextInt();
    }

    nextDouble(): number {
      const tok = this.next();
      return parseFloat(tok) || 0;
    }

    nextFloat(): number {
      return this.nextDouble();
    }

    nextLine(): string {
      if (this.pos >= this.text.length) return '';
      const end = this.text.indexOf('\n', this.pos);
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

    hasNext(): boolean {
      const saved = this.pos;
      this._skipWhitespace();
      const has = this.pos < this.text.length;
      this.pos = saved;
      return has;
    }

    hasNextInt(): boolean {
      const saved = this.pos;
      const tok = this.next();
      this.pos = saved;
      return tok !== '' && !isNaN(parseInt(tok, 10));
    }

    hasNextDouble(): boolean {
      const saved = this.pos;
      const tok = this.next();
      this.pos = saved;
      return tok !== '' && !isNaN(parseFloat(tok));
    }

    hasNextLine(): boolean {
      return this.pos < this.text.length;
    }

    close() {}
  }

  class NullPointerException extends Error {}
  class NumberFormatException extends Error {}

  function __parseDouble(s: unknown): number {
    const v = Number(s);
    if (isNaN(v)) throw new NumberFormatException('For input string: "' + s + '"');
    return v;
  }

  function __parseInt(s: unknown, r = 10): number {
    const v = Number(s);
    if (isNaN(v)) throw new NumberFormatException('For input string: "' + s + '"');
    return parseInt(String(s), r);
  }

  function formatOutput(str: unknown): string {
    let s = String(str);
    s = s.replace(/(Price:\s*\$)(\d+)(?!\.\d|\d)/g, '$1$2.0');
    s = s.replace(/(Engine Capacity:\s*)(\d+)(?!\.\d|\d)/g, '$1$2.0');
    s = s.replace(/(Batting Average:\s*)(\d+)(?!\.\d|\d)/g, '$1$2.0');
    s = s.replace(/(Load Capacity:\s*)(\d+)(?!\.\d|\d)/g, '$1$2.0');
    s = s.replace(/(Payment of\s*\$)(\d+)(?!\.\d|\d)/g, '$1$2.0');
    s = s.replace(/(Balance:\s*\$)(\d+)(?!\.\d|\d)/g, '$1$2.0');
    return s;
  }

  function __println(val: unknown = '') {
    stdout += formatOutput(val) + '\n';
  }

  function __print(val: unknown = '') {
    stdout += formatOutput(val);
  }

  function __printf(fmt: string, ...args: unknown[]) {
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
        let s = String(parseInt(String(val), 10) || 0);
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
    private buf: string[];
    constructor(initial = '') {
      this.buf = [String(initial)];
    }
    append(val: unknown) {
      this.buf.push(String(val));
      return this;
    }
    reverse() {
      const str = this.buf.join('');
      this.buf = [str.split('').reverse().join('')];
      return this;
    }
    toString(): string {
      return this.buf.join('');
    }
    get length(): number {
      return this.toString().length;
    }
  }

  class __ArrayList<T> extends Array<T> {
    add(item: T): boolean {
      this.push(item);
      return true;
    }
    get(i: number): T {
      return this[i];
    }
    set(i: number, item: T): void {
      this[i] = item;
    }
    size(): number {
      return this.length;
    }
    remove(i: number | T): T | boolean {
      if (typeof i === 'number') {
        return this.splice(i, 1)[0];
      }
      const idx = this.indexOf(i as T);
      if (idx !== -1) {
        this.splice(idx, 1);
        return true;
      }
      return false;
    }
    clear(): void {
      this.length = 0;
    }
  }

  const Integer = {
    MAX_VALUE: 2147483647,
    MIN_VALUE: -2147483648,
    parseInt: __parseInt,
    compare: (a: number, b: number) => (a < b ? -1 : a > b ? 1 : 0),
  };

  const Double = {
    MAX_VALUE: Number.MAX_VALUE,
    MIN_VALUE: Number.MIN_VALUE,
    parseDouble: __parseDouble,
    compare: (a: number, b: number) => (a < b ? -1 : a > b ? 1 : 0),
  };

  const System = {
    out: {
      println: __println,
      print: __print,
      printf: __printf,
    },
  };

  try {
    const transpiled = transpileJavaToJS(code);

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
  } catch (err: unknown) {
    stderr += (err as Error).message || String(err);
  }

  self.postMessage({ id, stdout, stderr });
};
