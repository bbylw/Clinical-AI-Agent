import type { ReactNode } from 'react';

interface SafeMarkdownProps {
  content: string;
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  // Handles **bold**, `code`, and [label](url) safely without innerHTML
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)]+\)|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokenIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${tokenIdx++}`;
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={key} className="font-semibold text-[var(--fg)]">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={key}
          className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[0.85em] text-[var(--accent)]"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('[')) {
      const linkMatch = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/.exec(token);
      if (linkMatch) {
        nodes.push(
          <a
            key={key}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] underline underline-offset-2 hover:opacity-80"
          >
            {linkMatch[1]}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={key} className="italic text-[var(--muted)]">
          {token.slice(1, -1)}
        </em>,
      );
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

/**
 * Strips YAML frontmatter from SKILL.md for cleaner preview rendering.
 */
function stripFrontmatter(md: string): { frontmatter: string | null; body: string } {
  const normalized = md.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { frontmatter: null, body: normalized };
  }
  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    return { frontmatter: null, body: normalized };
  }
  return {
    frontmatter: normalized.slice(4, endIdx).trim(),
    body: normalized.slice(endIdx + 5),
  };
}

export function SafeMarkdown({ content }: SafeMarkdownProps) {
  const { frontmatter, body } = stripFrontmatter(content);
  const lines = body.split('\n');
  const elements: ReactNode[] = [];

  if (frontmatter) {
    elements.push(
      <pre
        key="frontmatter"
        className="mb-5 whitespace-pre-wrap break-words rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5 font-mono text-xs leading-relaxed text-[var(--muted)]"
      >
        {frontmatter}
      </pre>,
    );
  }

  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const rawLine = lines[i] ?? '';
    const line = rawLine.trimEnd();

    if (!line.trim()) {
      i += 1;
      continue;
    }

    if (/^---+$/.test(line.trim())) {
      elements.push(<hr key={`hr-${blockKey++}`} className="my-5 border-[var(--border)]" />);
      i += 1;
      continue;
    }

    if (line.startsWith('### ')) {
      elements.push(
        <h4 key={`h4-${blockKey++}`} className="mt-6 mb-2 text-sm font-bold text-[var(--fg)]">
          {renderInline(line.slice(4), `h4-${blockKey}`)}
        </h4>,
      );
      i += 1;
      continue;
    }

    if (line.startsWith('## ')) {
      elements.push(
        <h3
          key={`h3-${blockKey++}`}
          className="mt-7 mb-2.5 border-b border-[var(--border)] pb-1.5 text-base font-bold text-[var(--fg)]"
        >
          {renderInline(line.slice(3), `h3-${blockKey}`)}
        </h3>,
      );
      i += 1;
      continue;
    }

    if (line.startsWith('# ')) {
      elements.push(
        <h2
          key={`h2-${blockKey++}`}
          className="mt-2 mb-3 text-xl font-bold tracking-tight text-[var(--fg)]"
        >
          {renderInline(line.slice(2), `h2-${blockKey}`)}
        </h2>,
      );
      i += 1;
      continue;
    }

    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && (lines[i] ?? '').startsWith('> ')) {
        quoteLines.push((lines[i] ?? '').slice(2));
        i += 1;
      }
      elements.push(
        <blockquote
          key={`bq-${blockKey++}`}
          className="my-4 rounded-r-lg border-l-2 border-[var(--accent)] bg-[var(--bg-subtle)] px-4 py-3 text-xs leading-relaxed text-[var(--fg-secondary)]"
        >
          {quoteLines.map((ql, idx) => (
            <p key={idx} className={idx > 0 ? 'mt-1' : ''}>
              {renderInline(ql, `bq-${blockKey}-${idx}`)}
            </p>
          ))}
        </blockquote>,
      );
      continue;
    }

    // Markdown table
    if (
      line.trim().startsWith('|') &&
      i + 1 < lines.length &&
      /^\|[\s:|-]+\|$/.test((lines[i + 1] ?? '').trim())
    ) {
      const headers = splitTableRow(line);
      i += 2;
      const bodyRows: string[][] = [];
      while (i < lines.length && (lines[i] ?? '').trim().startsWith('|')) {
        bodyRows.push(splitTableRow(lines[i] ?? ''));
        i += 1;
      }
      const tblKey = blockKey++;
      elements.push(
        <div
          key={`tbl-${tblKey}`}
          className="my-4 overflow-x-auto rounded-lg border border-[var(--border)]"
        >
          <table className="clinical-table text-xs">
            <thead>
              <tr>
                {headers.map((h, ci) => (
                  <th key={ci}>{renderInline(h, `th-${tblKey}-${ci}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bodyRows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci}>{renderInline(cell, `td-${tblKey}-${ri}-${ci}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Bullet list
    if (/^[-*] /.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^[-*] /.test((lines[i] ?? '').trim())) {
        items.push((lines[i] ?? '').trim().slice(2));
        i += 1;
      }
      const ulKey = blockKey++;
      elements.push(
        <ul
          key={`ul-${ulKey}`}
          className="my-3 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[var(--fg-secondary)] sm:text-[13px]"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, `li-${ulKey}-${idx}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // Ordered list
    if (/^\d+\. /.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test((lines[i] ?? '').trim())) {
        items.push((lines[i] ?? '').trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      const olKey = blockKey++;
      elements.push(
        <ol
          key={`ol-${olKey}`}
          className="my-3 list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-[var(--fg-secondary)] sm:text-[13px]"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, `oli-${olKey}-${idx}`)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // Paragraph
    elements.push(
      <p
        key={`p-${blockKey++}`}
        className="my-2.5 text-xs leading-relaxed text-[var(--fg-secondary)] sm:text-[13px]"
      >
        {renderInline(line.trim(), `p-${blockKey}`)}
      </p>,
    );
    i += 1;
  }

  return <div>{elements}</div>;
}
