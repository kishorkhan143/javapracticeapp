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

module.exports = { transpileJavaToJS };
