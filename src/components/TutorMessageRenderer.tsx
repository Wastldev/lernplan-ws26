import React from 'react';
import katex from 'katex';
import { CodeBlock } from './CodeBlock';

interface TutorMessageRendererProps {
  text: string;
}

function renderInlineLatexAndMarkdown(line: string, keyPrefix: string): React.ReactNode[] {
  // Split by inline math $...$ (non-greedy, not preceded by \)
  const parts = line.split(/(\$[^$\n]+\$)/g);
  return parts.map((part, i) => {
    if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
      const latex = part.slice(1, -1);
      try {
        const html = katex.renderToString(latex, {
          displayMode: false,
          throwOnError: false,
        });
        return (
          <span
            key={`${keyPrefix}-m-${i}`}
            className="inline-math"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      } catch {
        return <code key={`${keyPrefix}-m-${i}`}>{latex}</code>;
      }
    }

    // Handle inline code `...`, **bold**, *italic*
    const tokens = part.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return (
      <React.Fragment key={`${keyPrefix}-t-${i}`}>
        {tokens.map((tok, j) => {
          if (tok.startsWith('`') && tok.endsWith('`') && tok.length > 2) {
            return (
              <code key={j} className="tutor-inline-code">
                {tok.slice(1, -1)}
              </code>
            );
          }
          if (tok.startsWith('**') && tok.endsWith('**') && tok.length > 4) {
            return <strong key={j}>{tok.slice(2, -2)}</strong>;
          }
          if (tok.startsWith('*') && tok.endsWith('*') && tok.length > 2) {
            return <em key={j}>{tok.slice(1, -1)}</em>;
          }
          return <React.Fragment key={j}>{tok}</React.Fragment>;
        })}
      </React.Fragment>
    );
  });
}

export const TutorMessageRenderer: React.FC<TutorMessageRendererProps> = ({ text }) => {
  // 1. Split by fenced code blocks ```lang ... ```
  const segments = text.split(/(```[\s\S]*?```)/g);

  return (
    <div className="tutor-markdown">
      {segments.map((seg, segIdx) => {
        if (seg.startsWith('```') && seg.endsWith('```')) {
          const inner = seg.slice(3, -3);
          const firstNewline = inner.indexOf('\n');
          const code = firstNewline >= 0 ? inner.slice(firstNewline + 1) : inner;
          return <CodeBlock key={`code-${segIdx}`} code={code.trimEnd()} />;
        }

        // 2. Split by display math $$...$$
        const mathParts = seg.split(/(\$\$[\s\S]*?\$\$)/g);
        return (
          <React.Fragment key={`seg-${segIdx}`}>
            {mathParts.map((mp, mpIdx) => {
              if (mp.startsWith('$$') && mp.endsWith('$$') && mp.length > 4) {
                const latex = mp.slice(2, -2).trim();
                const html = katex.renderToString(latex, {
                  displayMode: true,
                  throwOnError: false,
                });
                return (
                  <div
                    key={`dm-${segIdx}-${mpIdx}`}
                    className="math-block tutor-math-block"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                );
              }

              // 3. Render line-by-line markdown (headings, lists, paragraphs)
              const lines = mp.split('\n');
              return (
                <React.Fragment key={`txt-${segIdx}-${mpIdx}`}>
                  {lines.map((line, lineIdx) => {
                    const trimmed = line.trim();
                    if (!trimmed) return <div key={lineIdx} className="tutor-spacer" />;

                    if (trimmed.startsWith('### ')) {
                      return (
                        <h4 key={lineIdx} className="tutor-h4">
                          {renderInlineLatexAndMarkdown(trimmed.slice(4), `${segIdx}-${mpIdx}-${lineIdx}`)}
                        </h4>
                      );
                    }
                    if (trimmed.startsWith('## ')) {
                      return (
                        <h3 key={lineIdx} className="tutor-h3">
                          {renderInlineLatexAndMarkdown(trimmed.slice(3), `${segIdx}-${mpIdx}-${lineIdx}`)}
                        </h3>
                      );
                    }
                    if (/^[-*•]\s+/.test(trimmed)) {
                      return (
                        <div key={lineIdx} className="tutor-list-item">
                          <span className="tutor-bullet">•</span>
                          <span>
                            {renderInlineLatexAndMarkdown(
                              trimmed.replace(/^[-*•]\s+/, ''),
                              `${segIdx}-${mpIdx}-${lineIdx}`
                            )}
                          </span>
                        </div>
                      );
                    }
                    if (/^\d+\.\s+/.test(trimmed)) {
                      const match = trimmed.match(/^(\d+\.)\s+(.*)$/);
                      if (match) {
                        return (
                          <div key={lineIdx} className="tutor-list-item">
                            <span className="tutor-bullet">{match[1]}</span>
                            <span>
                              {renderInlineLatexAndMarkdown(match[2], `${segIdx}-${mpIdx}-${lineIdx}`)}
                            </span>
                          </div>
                        );
                      }
                    }

                    return (
                      <p key={lineIdx} className="tutor-p">
                        {renderInlineLatexAndMarkdown(trimmed, `${segIdx}-${mpIdx}-${lineIdx}`)}
                      </p>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </React.Fragment>
        );
      })}
    </div>
  );
};
