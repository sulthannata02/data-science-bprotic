'use client';

import React, { useState, useMemo } from 'react';
import { Copy, Check, Terminal, FileCode, Sparkles } from 'lucide-react';

interface CodeBlockProps {
  language: string;
  filename?: string;
  code: string;
  output?: string;
  explanation?: string;
}

interface Token {
  type: 'keyword' | 'builtin' | 'constant' | 'string' | 'number' | 'comment' | 'function' | 'operator' | 'variable' | 'plain';
  text: string;
}

// Tokenize a single line of Python code into colorful tokens
function tokenizePythonLine(line: string): Token[] {
  const pattern = /(#.*$)|([rfbRFB]?(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'))|(\b\d+(?:\.\d+)?\b)|(\b[a-zA-Z_]\w*\b)|(==|!=|<=|>=|\+=|-=|\*=|\/=|->|\*\*|\/\/|[^\s\w])/g;

  const keywords = new Set([
    'import', 'from', 'as', 'def', 'return', 'class', 'if', 'elif', 'else',
    'for', 'while', 'try', 'except', 'finally', 'with', 'in', 'is', 'not',
    'and', 'or', 'lambda', 'yield', 'pass', 'break', 'continue', 'raise'
  ]);

  const builtins = new Set([
    'print', 'len', 'range', 'type', 'int', 'float', 'str', 'list', 'dict',
    'set', 'tuple', 'sum', 'min', 'max', 'round', 'open', 'enumerate', 'zip',
    'apply', 'describe', 'head', 'tail', 'info', 'shape'
  ]);

  const constants = new Set(['True', 'False', 'None']);

  const tokens: Token[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'plain', text: line.slice(lastIndex, match.index) });
    }

    const [, comment, string, number, word, op] = match;

    if (comment) {
      tokens.push({ type: 'comment', text: comment });
    } else if (string) {
      tokens.push({ type: 'string', text: string });
    } else if (number) {
      tokens.push({ type: 'number', text: number });
    } else if (word) {
      if (keywords.has(word)) {
        tokens.push({ type: 'keyword', text: word });
      } else if (constants.has(word)) {
        tokens.push({ type: 'constant', text: word });
      } else if (builtins.has(word)) {
        tokens.push({ type: 'builtin', text: word });
      } else if (line[pattern.lastIndex] === '(') {
        tokens.push({ type: 'function', text: word });
      } else {
        tokens.push({ type: 'variable', text: word });
      }
    } else if (op) {
      tokens.push({ type: 'operator', text: op });
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ type: 'plain', text: line.slice(lastIndex) });
  }

  return tokens;
}

export function CodeBlock({ language, filename, code, output, explanation }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  // Pre-tokenize lines
  const lines = useMemo(() => {
    const rawLines = code.trim().split('\n');
    return rawLines.map((line) => ({
      raw: line,
      tokens: tokenizePythonLine(line),
    }));
  }, [code]);

  return (
    <div className="code-block-wrapper my-4 position-relative">
      {/* Sci-fi Corner Highlights */}
      <span className="holo-corner holo-corner-tl"></span>
      <span className="holo-corner holo-corner-tr"></span>
      <span className="holo-corner holo-corner-bl"></span>
      <span className="holo-corner holo-corner-br"></span>

      {/* Code Header Bar */}
      <div className="code-header d-flex flex-wrap justify-content-between align-items-center gap-2">
        <div className="d-flex align-items-center gap-2 gap-sm-3 min-w-0">
          {/* Traffic Window Dots */}
          <div className="terminal-dots d-flex gap-1 flex-shrink-0">
            <span className="dot dot-red"></span>
            <span className="dot dot-yellow"></span>
            <span className="dot dot-green"></span>
          </div>

          <div className="d-flex align-items-center gap-1 gap-sm-2 min-w-0">
            <FileCode size={15} className="text-accent flex-shrink-0" />
            <span className="code-filename font-monospace text-truncate">
              {filename || `script.${language === 'python' ? 'py' : 'ts'}`}
            </span>
          </div>
        </div>

        <div className="d-flex align-items-center gap-2 flex-shrink-0">
          <span className="code-lang-badge">{language.toUpperCase()}</span>
          <button
            onClick={handleCopy}
            className={`btn-copy ${copied ? 'copied' : ''}`}
            title="Salin Kode ke Clipboard"
            aria-label="Copy code"
          >
            {copied ? (
              <>
                <Check size={14} className="text-success" />
                <span className="d-none d-sm-inline">TERSEDIA!</span>
                <span className="d-inline d-sm-none">OK</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span className="d-none d-sm-inline">SALIN KODE</span>
                <span className="d-inline d-sm-none">SALIN</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Area with Syntax Highlighting & Line Numbers */}
      <div className="code-container">
        <pre className="code-pre">
          <table className="code-table w-100">
            <tbody>
              {lines.map((item, idx) => (
                <tr key={idx} className="code-line-row">
                  {/* Line Number Gutter */}
                  <td className="code-line-number text-end pe-3 user-select-none">
                    {String(idx + 1).padStart(2, '0')}
                  </td>
                  {/* Highlighted Line Content */}
                  <td className="code-line-content">
                    {item.tokens.map((token, tIdx) => (
                      <span key={tIdx} className={`syn-${token.type}`}>
                        {token.text}
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </pre>
      </div>

      {/* Simulated Terminal / Output Area */}
      {output && (
        <div className="code-output-container">
          <div className="output-header d-flex flex-wrap align-items-center justify-content-between gap-1 mb-2">
            <div className="d-flex align-items-center gap-2 min-w-0">
              <Terminal size={14} className="text-accent flex-shrink-0" />
              <span className="output-title font-monospace text-truncate">
                [ TERMINAL OUTPUT // CELL EXECUTION ]
              </span>
            </div>
            <span className="text-xs font-monospace holo-cyan-bright flex-shrink-0">EXIT: 0 // OK</span>
          </div>
          <pre className="output-pre font-monospace">
            <code>{output.trim()}</code>
          </pre>
        </div>
      )}

      {/* Explanation Footer */}
      {explanation && (
        <div className="code-explanation d-flex align-items-start gap-2">
          <Sparkles size={16} className="text-accent flex-shrink-0 mt-1" />
          <p className="mb-0 text-sm">{explanation}</p>
        </div>
      )}
    </div>
  );
}
