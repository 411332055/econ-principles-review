import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Safely renders text with LaTeX delimited ONLY by \(...\) (inline) and \[...\] (display).
 * Monetary signs like $5 or $40,000 remain plain React text nodes and never conflict with math.
 */
export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  const parts: React.ReactNode[] = [];
  const regex = /(\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <React.Fragment key={`t-${keyIdx++}`}>
          {text.slice(lastIndex, match.index)}
        </React.Fragment>
      );
    }

    const token = match[0];
    const isDisplay = token.startsWith('\\[');
    const expr = token.slice(2, -2);
    const html = katex.renderToString(expr, {
      displayMode: isDisplay,
      throwOnError: false,
      trust: false,
    });

    if (isDisplay) {
      parts.push(
        <div
          key={`m-${keyIdx++}`}
          className="my-2 overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } else {
      parts.push(
        <span
          key={`m-${keyIdx++}`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(
      <React.Fragment key={`t-${keyIdx++}`}>{text.slice(lastIndex)}</React.Fragment>
    );
  }

  return <span className={className}>{parts}</span>;
};

interface MathBlockProps {
  formula: string;
  className?: string;
}

export const MathBlock: React.FC<MathBlockProps> = ({ formula, className = '' }) => {
  const html = katex.renderToString(formula, {
    displayMode: true,
    throwOnError: false,
    trust: false,
  });
  return (
    <div
      className={`my-2 overflow-x-auto rounded-lg bg-slate-50 px-3 py-2 border border-slate-200 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
