# Java Practice Platform

A complete, production-ready Java practice platform featuring 114 interactive programming problems across 13 core topics (Decision Making, Looping, 1D & 2D Arrays, Strings, Recursion, Class & Objects, Encapsulation, Inheritance, Polymorphism, Abstraction, Interfaces, and Exception Handling).

---

## Features

- **114 Complete Problems**: Extracted and verified from standard competitive programming dumps. Each problem includes problem description, input/output specifications, sample test cases, starter code, reference solution, and beginner explanations.
- **Client-Side Execution (Zero Server-Side Dependency)**:
  - **Primary**: Web Worker in-browser JVM simulator with standard library support (`Scanner`, `System.out`, `System.in`, `String`, `Math`, `Character`, `ArrayList`, `StringBuilder`, OOP classes) with a strict **5-second timeout** protecting against infinite loops.
  - **WebAssembly JVM Option**: Lazy loader for CheerpJ 3.0 WebAssembly JVM.
  - **Local JDK Runner**: Optional standalone local runner scripts (`public/local-runner.js` and `public/LocalRunner.java`) that use the user's locally installed JDK on `http://localhost:8080/run` with CORS enabled.
- **Monaco Code Editor**: Professional Java syntax highlighting (keywords, types, strings, numbers, comments, methods), line numbers, auto-indent, bracket matching, autocomplete, and keyboard shortcuts (`Ctrl+Enter` to Run, `Ctrl+Shift+Enter` to Submit).
- **Test Case Validation**: Compares raw standard output against expected outputs after trimming trailing whitespace and normalizing line endings. Solved status is awarded only when 100% of test cases pass.
- **Persistent Progress**: Problem completion and user code drafts are saved automatically in `localStorage`.
- **Minimalist Developer Design**: Dark aesthetic (`#0a0a0a` to `#111111`), crisp white/gray typography, 1px borders, and a single `#22c55e` green accent for buttons and PASS states.

---

## How Local Java Execution Works

Code compiles and runs directly on the user's machine without any server execution:

1. **In-Browser Web Worker (Default)**:
   - When the user presses **Run** or **Submit**, code and standard input (`stdin`) are dispatched to a dedicated Web Worker (`src/workers/javaRunner.worker.ts`).
   - The sandbox emulates standard Java runtime behavior: parsing tokens, streams, classes, methods, and math operations.
   - A 5-second `worker.terminate()` watchdog enforces strict infinite loop protection.

2. **Local JDK Runner (Optional Fallback)**:
   - If the student has a standard JDK installed and wishes to run through native `javac`/`java`, they can start the local runner:
   ```bash
   # Using Node.js:
   node public/local-runner.js

   # OR using pure Java:
   java public/LocalRunner.java
   ```
   - The web app auto-detects `http://localhost:8080/health` and forwards execution requests to compile with native `javac` and run with `java`.

---

## Running Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. Open `http://localhost:3000` in your browser.

---

## Deployment Step-by-Step

The application builds into pure static HTML/CSS/JS with no backend required. It can be hosted for free on any static host:

### Vercel
1. Push this repository to GitHub/GitLab.
2. In the Vercel dashboard, click **Add New Project** and select your repository.
3. Build Settings:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**.

### Netlify
1. Connect your repository in Netlify.
2. Build Settings:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
3. Click **Deploy Site**.

### GitHub Pages
1. In `vite.config.ts`, set `base: './'` for relative asset paths if deploying to a subpath.
2. Run `npm run build`.
3. Push the contents of the `dist/` directory to the `gh-pages` branch.

---

## Verification & Self-Testing

To verify the question dataset and reference solutions locally, run:
```bash
node scripts/verify_solutions.cjs
```
This tests reference solutions across different topics against their test suites to verify passing status, and tests a deliberately incorrect solution to confirm it fails.
