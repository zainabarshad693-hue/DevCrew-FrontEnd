import React from 'react';

function highlightLine(line, language) {
  const trimmed = line.trim();
  if (
    (language === 'python' && trimmed.startsWith('#')) ||
    ((language === 'javascript' || language === 'jsx' || language === 'css') &&
      (trimmed.startsWith('//') || trimmed.startsWith('/*')))
  ) {
    return <span className="text-slate-500 italic">{line}</span>;
  }

  if (language === 'python' && trimmed.startsWith('@')) {
    return <span className="text-cyan-400">{line}</span>;
  }

  if (language === 'markdown') {
    if (trimmed.startsWith('#')) return <span className="text-cyan-300 font-semibold">{line}</span>;
    if (trimmed.startsWith('-')) return <span className="text-slate-200">{line}</span>;
  }

  // Tokenize strings, keywords, numbers, and identifiers safely
  const tokenRegex =
    /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:from|import|export|default|def|return|if|else|not|raise|class|const|let|async|await|function|new|throw|true|false|None|useState|useEffect)\b|\b\d+\b)/g;

  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <span key={`${lastIndex}-t`} className="text-slate-200">
          {line.slice(lastIndex, match.index)}
        </span>
      );
    }

    const token = match[0];
    let cls = 'text-slate-200';
    if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) {
      cls = 'text-emerald-300';
    } else if (/^\d+$/.test(token)) {
      cls = 'text-amber-300';
    } else {
      cls = 'text-violet-400 font-medium';
    }

    parts.push(
      <span key={`${match.index}-m`} className={cls}>
        {token}
      </span>
    );
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(
      <span key={`${lastIndex}-end`} className="text-slate-200">
        {line.slice(lastIndex)}
      </span>
    );
  }

  return parts.length ? parts : <span>&nbsp;</span>;
}

export default function CodeHighlighter({ code, language = 'python', highlightLines = [] }) {
  const lines = code.split('\n');

  return (
    <div className="font-mono text-[12px] sm:text-[13px] leading-[1.75] overflow-x-auto dark-scroll py-3">
      {lines.map((line, index) => {
        const lineNum = index + 1;
        const isPatched = highlightLines.includes(lineNum);
        return (
          <div
            key={lineNum}
            className={`flex px-4 transition-colors ${
              isPatched
                ? 'bg-emerald-500/15 border-l-2 border-emerald-400'
                : 'hover:bg-white/[0.03]'
            }`}
          >
            <span className="w-8 shrink-0 select-none text-right pr-4 text-slate-600 text-[11.5px]">
              {lineNum}
            </span>
            <pre className="whitespace-pre font-mono m-0">{highlightLine(line, language)}</pre>
          </div>
        );
      })}
    </div>
  );
}
