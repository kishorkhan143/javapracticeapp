#!/usr/bin/env node
/**
 * Java Practice Platform - Optional Local Runner
 * Exposes a tiny HTTP service on http://localhost:8080/run
 * Compiles and runs Java code directly using the user's local JDK (javac/java).
 * Locked to CORS for the web practice platform.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');

const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  // CORS configuration
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === 'GET' && (req.url === '/health' || req.url === '/')) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', engine: 'local-jdk' }));
    return;
  }

  if (req.method === 'POST' && req.url === '/run') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const { code, stdin = '' } = JSON.parse(body || '{}');
        if (!code) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Missing code' }));
          return;
        }

        // Create temporary directory for compilation
        const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'java-run-'));
        const sourcePath = path.join(tmpDir, 'Solution.java');
        fs.writeFileSync(sourcePath, code);

        // 1. Compile with javac
        const javac = spawnSync('javac', [sourcePath], {
          timeout: 8000,
          encoding: 'utf-8'
        });

        if (javac.status !== 0) {
          const stderr = javac.stderr || javac.stdout || 'Compilation failed';
          fs.rmSync(tmpDir, { recursive: true, force: true });
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ stdout: '', stderr }));
          return;
        }

        // 2. Run with java (5s timeout)
        const java = spawnSync('java', ['-cp', tmpDir, 'Solution'], {
          input: stdin,
          timeout: 5000,
          encoding: 'utf-8'
        });

        const stdout = java.stdout || '';
        const stderr = java.stderr || '';

        fs.rmSync(tmpDir, { recursive: true, force: true });

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ stdout, stderr }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ stdout: '', stderr: String(err) }));
      }
    });
    return;
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`[Java Local Runner] Server running at http://localhost:${PORT}`);
  console.log(`[Java Local Runner] Ready to compile and execute student Java programs locally.`);
});
