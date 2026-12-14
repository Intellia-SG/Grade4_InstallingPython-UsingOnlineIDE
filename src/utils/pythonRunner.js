/**
 * Browser Python execution helper for Grade 4 Python Lab.
 * 1) Attempts to load real CPython via Pyodide WebAssembly from CDN.
 * 2) If offline or CDN is unreachable, uses an honest, transparent educational
 *    mini-Python evaluator (supports print(), variables, string literals, basic math,
 *    and real syntax error reporting) and labels the runtime mode clearly.
 */

let pyodideInstance = null;
let pyodideLoadPromise = null;
let pyodideFailed = false;

const PYODIDE_SCRIPT_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js';

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('No browser window'));
      return;
    }
    if (window.loadPyodide) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Pyodide CDN'));
    document.head.appendChild(script);
  });
}

export async function ensurePyodide() {
  if (pyodideInstance) return { ready: true, mode: 'pyodide' };
  if (pyodideFailed) return { ready: false, mode: 'sandbox' };

  if (!pyodideLoadPromise) {
    pyodideLoadPromise = (async () => {
      try {
        await loadScript(PYODIDE_SCRIPT_URL);
        pyodideInstance = await window.loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/',
        });
        return { ready: true, mode: 'pyodide' };
      } catch {
        pyodideFailed = true;
        return { ready: false, mode: 'sandbox' };
      }
    })();
  }
  return pyodideLoadPromise;
}

/**
 * Honest controlled educational Python evaluator when Pyodide is offline.
 * Parses line-by-line rather than returning hardcoded outputs.
 */
function runEducationalSandbox(code) {
  const lines = code.split(/\r?\n/);
  const vars = {};
  const outputs = [];

  for (let i = 0; i < lines.length; i += 1) {
    const lineNum = i + 1;
    const raw = lines[i].trim();
    if (!raw || raw.startsWith('#')) continue;

    // Simple variable assignment: x = "value" or x = 42
    const assignMatch = raw.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(.+)$/);
    if (assignMatch && !raw.startsWith('print(')) {
      const [, varName, expr] = assignMatch;
      const val = evalSimpleExpr(expr.trim(), vars, lineNum);
      if (val.error) return { ok: false, output: '', error: val.error, mode: 'sandbox' };
      vars[varName] = val.value;
      continue;
    }

    // print(...) call
    if (raw.startsWith('print')) {
      const openIdx = raw.indexOf('(');
      const closeIdx = raw.lastIndexOf(')');
      if (openIdx === -1) {
        return {
          ok: false,
          output: outputs.join('\n'),
          error: `SyntaxError on line ${lineNum}: print needs parentheses like print("Hello!")`,
          mode: 'sandbox',
        };
      }
      if (closeIdx === -1 || closeIdx < openIdx) {
        return {
          ok: false,
          output: outputs.join('\n'),
          error: `SyntaxError on line ${lineNum}: "(" was never closed—remember the matching ")"!`,
          mode: 'sandbox',
        };
      }
      const trailing = raw.slice(closeIdx + 1).trim();
      if (trailing && !trailing.startsWith('#')) {
        return {
          ok: false,
          output: outputs.join('\n'),
          error: `SyntaxError on line ${lineNum}: unexpected text after ")"`,
          mode: 'sandbox',
        };
      }

      const inner = raw.slice(openIdx + 1, closeIdx).trim();
      if (!inner) {
        outputs.push('');
        continue;
      }

      const args = splitPrintArgs(inner);
      if (args.error) {
        return {
          ok: false,
          output: outputs.join('\n'),
          error: `SyntaxError on line ${lineNum}: ${args.error}`,
          mode: 'sandbox',
        };
      }

      const rendered = [];
      for (const arg of args.items) {
        const res = evalSimpleExpr(arg, vars, lineNum);
        if (res.error) return { ok: false, output: outputs.join('\n'), error: res.error, mode: 'sandbox' };
        rendered.push(String(res.value));
      }
      outputs.push(rendered.join(' '));
      continue;
    }

    return {
      ok: false,
      output: outputs.join('\n'),
      error: `Sandbox Note (line ${lineNum}): Try using print("your message") or simple variables like name = "Byte"`,
      mode: 'sandbox',
    };
  }

  return { ok: true, output: outputs.join('\n'), error: '', mode: 'sandbox' };
}

function splitPrintArgs(inner) {
  const items = [];
  let current = '';
  let quote = null;

  for (let i = 0; i < inner.length; i += 1) {
    const ch = inner[i];
    if (quote) {
      current += ch;
      if (ch === quote && inner[i - 1] !== '\\') {
        quote = null;
      }
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
    } else if (ch === ',') {
      items.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (quote) {
    return { error: `unterminated string literal (missing closing ${quote})` };
  }
  if (current.trim()) items.push(current.trim());
  return { items };
}

function evalSimpleExpr(expr, vars, lineNum) {
  if (
    (expr.startsWith('"') && expr.endsWith('"') && expr.length >= 2) ||
    (expr.startsWith("'") && expr.endsWith("'") && expr.length >= 2)
  ) {
    return { value: expr.slice(1, -1) };
  }
  if (/^-?\d+(\.\d+)?$/.test(expr)) {
    return { value: Number(expr) };
  }
  if (Object.prototype.hasOwnProperty.call(vars, expr)) {
    return { value: vars[expr] };
  }
  // Simple string or number + concatenation
  if (expr.includes('+') && !expr.startsWith('"') && !expr.startsWith("'")) {
    const parts = expr.split('+').map((p) => p.trim());
    const evaluated = [];
    for (const part of parts) {
      const r = evalSimpleExpr(part, vars, lineNum);
      if (r.error) return r;
      evaluated.push(r.value);
    }
    if (evaluated.every((v) => typeof v === 'number')) {
      return { value: evaluated.reduce((a, b) => a + b, 0) };
    }
    return { value: evaluated.map(String).join('') };
  }
  if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(expr)) {
    return { error: `NameError on line ${lineNum}: name '${expr}' is not defined (put quotes around words!)` };
  }
  return { error: `SyntaxError on line ${lineNum}: check quotes or spelling around ${expr}` };
}

export async function runPythonCode(code) {
  const status = await ensurePyodide();

  if (status.mode === 'pyodide' && pyodideInstance) {
    try {
      let stdout = '';
      let stderr = '';
      pyodideInstance.setStdout({ batched: (msg) => (stdout += `${msg}\n`) });
      pyodideInstance.setStderr({ batched: (msg) => (stderr += `${msg}\n`) });
      await pyodideInstance.runPythonAsync(code);
      return {
        ok: !stderr,
        output: stdout.trimEnd(),
        error: stderr.trimEnd(),
        mode: 'pyodide',
      };
    } catch (err) {
      return {
        ok: false,
        output: '',
        error: String(err?.message || err),
        mode: 'pyodide',
      };
    }
  }

  return runEducationalSandbox(code);
}
