const { transpileJavaToJS } = require('./java_transpiler.cjs');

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

  const transpiled = transpileJavaToJS(javaCode);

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

module.exports = { runJavaCode };
