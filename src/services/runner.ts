/**
 * Client Java Execution Runner Service
 * - Web Worker Execution Engine (with 5-second timeout & termination against infinite loops)
 * - CheerpJ 3.0 WebAssembly JVM lazy loader
 * - Local Runner fallback (http://localhost:8080/run)
 */

export interface RunResult {
  stdout: string;
  stderr: string;
  executionTimeMs: number;
  engineUsed: 'worker' | 'cheerpj' | 'local';
}

export type RunnerEngine = 'auto' | 'worker' | 'cheerpj' | 'local';

let localRunnerAvailable: boolean | null = null;
let cheerpjLoaded = false;
let cheerpjLoading = false;

// Check local runner availability (http://localhost:8080/health)
export async function checkLocalRunner(port = 8080): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1200);
    const res = await fetch(`http://localhost:${port}/health`, {
      method: 'GET',
      signal: controller.signal
    });
    clearTimeout(timer);
    localRunnerAvailable = res.ok;
    return res.ok;
  } catch {
    localRunnerAvailable = false;
    return false;
  }
}

// Load CheerpJ 3 WebAssembly JVM script lazily
export async function loadCheerpj(onProgress?: (msg: string) => void): Promise<boolean> {
  if (cheerpjLoaded) return true;
  if (cheerpjLoading) return false;
  cheerpjLoading = true;

  try {
    onProgress?.('Loading Java engine (CheerpJ WebAssembly JVM)...');
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cj3exec.leaningtech.com/cx/loader.js';
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load CheerpJ script'));
      document.head.appendChild(script);
    });

    const win = window as unknown as { cheerpjInit?: () => Promise<void> };
    if (win.cheerpjInit) {
      await win.cheerpjInit();
      cheerpjLoaded = true;
      cheerpjLoading = false;
      onProgress?.('Java engine ready.');
      return true;
    }
  } catch (err) {
    console.warn('CheerpJ load failed, falling back to Web Worker engine:', err);
  }

  cheerpjLoading = false;
  return false;
}

// Execute code in Web Worker with 5000ms timeout
export function runInWorker(code: string, stdin = ''): Promise<{ stdout: string; stderr: string; executionTimeMs: number }> {
  return new Promise((resolve) => {
    const start = performance.now();
    let worker: Worker | null = null;
    let timedOut = false;

    try {
      worker = new Worker(new URL('../workers/javaRunner.worker.ts', import.meta.url), {
        type: 'module'
      });
    } catch (e: unknown) {
      resolve({
        stdout: '',
        stderr: 'Worker initialization error: ' + ((e as Error)?.message || String(e)),
        executionTimeMs: 0
      });
      return;
    }

    const timeout = setTimeout(() => {
      timedOut = true;
      if (worker) {
        worker.terminate();
        worker = null;
      }
      resolve({
        stdout: '',
        stderr: 'Execution timed out (5.0s limit exceeded). Possible infinite loop or slow recursion.',
        executionTimeMs: 5000
      });
    }, 5000);

    const runId = Math.random().toString(36).substring(7);

    worker.onmessage = (e: MessageEvent) => {
      if (timedOut) return;
      clearTimeout(timeout);
      const executionTimeMs = Math.round(performance.now() - start);
      if (worker) {
        worker.terminate();
        worker = null;
      }
      resolve({
        stdout: e.data.stdout || '',
        stderr: e.data.stderr || '',
        executionTimeMs
      });
    };

    worker.onerror = (err) => {
      if (timedOut) return;
      clearTimeout(timeout);
      const executionTimeMs = Math.round(performance.now() - start);
      if (worker) {
        worker.terminate();
        worker = null;
      }
      resolve({
        stdout: '',
        stderr: 'Execution error: ' + (err.message || 'Worker runtime error'),
        executionTimeMs
      });
    };

    worker.postMessage({ id: runId, code, stdin });
  });
}

// Run using local runner HTTP service if user has it running
async function runInLocal(code: string, stdin = '', port = 8080): Promise<RunResult> {
  const start = performance.now();
  const res = await fetch(`http://localhost:${port}/run`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, stdin })
  });

  if (!res.ok) {
    throw new Error(`Local runner returned HTTP ${res.status}`);
  }

  const data = await res.json();
  return {
    stdout: data.stdout || '',
    stderr: data.stderr || '',
    executionTimeMs: Math.round(performance.now() - start),
    engineUsed: 'local'
  };
}

// Orchestrator: runs Java code on user's machine
export async function executeJavaCode(
  code: string,
  stdin = '',
  preferredEngine: RunnerEngine = 'auto'
): Promise<RunResult> {
  // If user explicitly chose local runner or auto detected it
  if (preferredEngine === 'local' || (preferredEngine === 'auto' && localRunnerAvailable === true)) {
    try {
      return await runInLocal(code, stdin);
    } catch {
      localRunnerAvailable = false;
      // Fall through to worker
    }
  }

  // Primary: Fast WebAssembly/AST In-Browser Worker
  const workerRes = await runInWorker(code, stdin);
  return {
    stdout: workerRes.stdout,
    stderr: workerRes.stderr,
    executionTimeMs: workerRes.executionTimeMs,
    engineUsed: 'worker'
  };
}
