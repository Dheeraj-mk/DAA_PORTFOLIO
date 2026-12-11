import { useEffect, useRef, useState } from 'react';
import './CodeBlock.css';

const CPP_KEYWORDS = new Set([
  'using', 'namespace', 'return', 'if', 'else', 'for', 'while', 'do',
  'switch', 'case', 'break', 'continue', 'default', 'struct', 'class',
  'public', 'private', 'protected', 'const', 'static', 'new', 'delete',
  'nullptr', 'true', 'false', 'include', 'define', 'sizeof', 'template',
  'typename', 'try', 'catch', 'throw',
]);

const CPP_TYPES = new Set([
  'int', 'long', 'short', 'double', 'float', 'char', 'bool', 'void',
  'auto', 'size_t', 'string', 'vector', 'pair', 'queue', 'stack',
  'priority_queue', 'map', 'set', 'std', 'cout', 'cin', 'endl',
]);

const TOKEN_PATTERN =
  /(\/\/.*$|\/\*[\s\S]*?\*\/|^#\s*\w+.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/gm;

function tokenizeLine(line) {
  const parts = [];
  let lastIndex = 0;
  let match;

  TOKEN_PATTERN.lastIndex = 0;
  while ((match = TOKEN_PATTERN.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }

    const token = match[0];
    let className = '';

    if (token.startsWith('//') || token.startsWith('/*')) {
      className = 'tok-comment';
    } else if (token.startsWith('#')) {
      className = 'tok-preprocessor';
    } else if (token.startsWith('"') || token.startsWith("'")) {
      className = 'tok-string';
    } else if (/^\d/.test(token)) {
      className = 'tok-number';
    } else if (CPP_KEYWORDS.has(token)) {
      className = 'tok-keyword';
    } else if (CPP_TYPES.has(token)) {
      className = 'tok-type';
    }

    parts.push(
      className ? (
        <span key={`${match.index}-${token}`} className={className}>
          {token}
        </span>
      ) : (
        token
      )
    );
    lastIndex = TOKEN_PATTERN.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts.length > 0 ? parts : ' ';
}

function CodeBlock({
  code,
  filename = 'program.cpp',
  language = 'C++',
  isPlaceholder = false,
}) {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const scheduleReset = () => {
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      resetTimerRef.current = null;
    }, 2000);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      scheduleReset();
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      scheduleReset();
    }
  };

  const lines = code.split('\n');

  return (
    <div className="code-block">
      <div className="code-block-header">
        <div className="code-block-meta">
          <span className="code-block-lang">{language}</span>
          <span className="code-block-filename">{filename}</span>
          {isPlaceholder && (
            <span className="code-block-placeholder-tag">Placeholder Code</span>
          )}
        </div>

        <button
          type="button"
          className={`code-copy-btn ${copied ? 'code-copy-btn--copied' : ''}`}
          onClick={handleCopy}
          aria-label="Copy source code"
        >
          {copied ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Copied
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy Code
            </>
          )}
        </button>
      </div>

      <div className="code-block-body">
        <div className="code-lines" role="region" aria-label={`${filename} source code`}>
          {lines.map((line, index) => (
            <div key={index} className="code-line">
              <span className="code-line-num">{index + 1}</span>
              <span className="code-line-content">{tokenizeLine(line)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CodeBlock;
