/**
 * A small YAML reader for pasted dashboard configurations: nested maps and lists,
 * quoted or plain scalars, comments and inline JSON-like values. It is not a full
 * YAML parser (no anchors, block scalars or multi-document files).
 */

interface Line {
  indent: number;
  text: string;
}

const PAIR = /^("[^"]*"|'[^']*'|[^:]+?):(?:\s+(.*))?$/;
const DASH = /^-(\s|$)/;

function stripComment(line: string): string {
  let quote = '';
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quote) {
      if (ch === quote) quote = '';
    } else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '#' && (i === 0 || /\s/.test(line[i - 1]))) return line.slice(0, i);
  }
  return line;
}

function unquote(text: string): string {
  const quoted = /^(["'])(.*)\1$/.exec(text);
  return quoted ? quoted[2] : text;
}

function scalar(text: string): unknown {
  if (/^(["']).*\1$/.test(text)) return unquote(text);
  if (text === 'true' || text === 'false') return text === 'true';
  if (text === 'null' || text === '~') return null;
  if (/^-?\d+(\.\d+)?$/.test(text)) return Number(text);
  if (/^[[{]/.test(text)) {
    try {
      return JSON.parse(text);
    } catch {
      if (text.startsWith('[') && text.endsWith(']'))
        return text
          .slice(1, -1)
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean)
          .map(scalar);
    }
  }
  return text;
}

export function parseYaml(source: string): unknown {
  const trimmed = source.trim();
  if (trimmed.startsWith('{')) return JSON.parse(trimmed);
  const lines: Line[] = [];
  for (const raw of source.split(/\r?\n/)) {
    const text = stripComment(raw).trimEnd();
    if (!text.trim() || text.trim() === '---') continue;
    lines.push({ indent: text.search(/\S/), text: text.trim() });
  }
  let pos = 0;
  const isList = (indent: number) =>
    pos < lines.length && lines[pos].indent === indent && DASH.test(lines[pos].text);

  const block = (indent: number): unknown => {
    if (isList(indent)) {
      const list: unknown[] = [];
      while (isList(indent)) {
        const line = lines[pos];
        const rest = line.text.slice(1).trim();
        if (!rest) {
          pos++;
          list.push(
            pos < lines.length && lines[pos].indent > indent ? block(lines[pos].indent) : null,
          );
        } else if (PAIR.test(rest) && !/^(["']).*\1$/.test(rest)) {
          const inner = indent + line.text.length - rest.length;
          lines[pos] = { indent: inner, text: rest };
          list.push(block(inner));
        } else {
          pos++;
          list.push(scalar(rest));
        }
      }
      return list;
    }
    const map: Record<string, unknown> = {};
    while (pos < lines.length && lines[pos].indent === indent && !DASH.test(lines[pos].text)) {
      const match = PAIR.exec(lines[pos].text);
      if (!match) throw new Error(`Cannot read line: ${lines[pos].text}`);
      pos++;
      const value = match[2];
      if (value) map[unquote(match[1])] = scalar(value);
      else if (pos < lines.length && lines[pos].indent > indent)
        map[unquote(match[1])] = block(lines[pos].indent);
      else map[unquote(match[1])] = isList(indent) ? block(indent) : null;
    }
    if (pos < lines.length && lines[pos].indent > indent)
      throw new Error(`Unexpected indentation: ${lines[pos].text}`);
    return map;
  };

  return lines.length ? block(lines[0].indent) : null;
}
