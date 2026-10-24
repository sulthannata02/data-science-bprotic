'use client';

import React, { useState } from 'react';
import { Copy, Check, Terminal, FileCode, Sparkles } from 'lucide-react';

interface CodeBlockProps {
  language: string;
  filename?: string;
  code: string;
  output?: string;
  explanation?: string;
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

  return (
    <div className="code-block-wrapper my-4">
      {/* Code Header Bar */}
      <div className="code-header d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <FileCode size={16} className="text-accent" />
          <span className="code-filename">{filename || `example.${language === 'python' ? 'py' : 'ts'}`}</span>
          <span className="code-lang-badge">{language.toUpperCase()}</span>
        </div>
        <button
          onClick={handleCopy}
          className={`btn-copy ${copied ? 'copied' : ''}`}
          title="Salin Kode ke Clipboard"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check size={14} className="text-success" />
              <span>Tersalin!</span>
            </>
          ) : (
            <>
              <Copy size={14} />
              <span>Salin Kode</span>
            </>
          )}
        </button>
      </div>

      {/* Code Area */}
      <div className="code-container">
        <pre className="code-pre">
          <code className={`language-${language}`}>{code.trim()}</code>
        </pre>
      </div>

      {/* Simulated Terminal / Output Area */}
      {output && (
        <div className="code-output-container">
          <div className="output-header d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-2">
              <Terminal size={14} className="text-secondary" />
              <span className="output-title">Simulasi Output Terminal / Jupyter:</span>
            </div>
            <div className="terminal-dots">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
          </div>
          <pre className="output-pre">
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
