import { compileCheck, type CMsg } from './cbugs';

/**
 * The C playground's error help (feature 7):
 *  - which line, with an arrow in the editor
 *  - what went wrong, in plain English (free for everyone)
 *  - "Show me the fix": the line before → after, and a button to apply it (Basic plan)
 * It uses the same small "compiler" as Bug Hunt (src/lib/cbugs.ts) plus the run's own error.
 */

export interface CodeFix {
  /** first line that changes (1-based) */
  line: number;
  /** the lines as they are now */
  before: string[];
  /** what they become */
  after: string[];
}

export interface ErrorHelp {
  /** 'error' = the program stopped; 'hint' = it ran, but a line looks wrong */
  level: 'error' | 'hint';
  /** the line to point at (1-based) */
  line: number | null;
  title: string;
  plain: string;
  fix: CodeFix | null;
}

/** Lines with the fix applied. */
export function applyFix(lines: string[], fix: CodeFix): string[] {
  const i = fix.line - 1;
  return [...lines.slice(0, i), ...fix.after, ...lines.slice(i + fix.before.length)];
}

const one = (lines: string[], line: number, after: string | string[] | null): CodeFix | null => {
  const now = lines[line - 1];
  if (now === undefined || after === null) return null;
  const a = Array.isArray(after) ? after : [after];
  if (a.length === 1 && a[0] === now) return null;
  return { line, before: [now], after: a };
};

/** The line with ; added at the end (before a // comment). */
function withSemicolon(s: string): string {
  const c = s.indexOf('//');
  const code = c >= 0 ? s.slice(0, c) : s;
  const rest = c >= 0 ? s.slice(c) : '';
  return `${code.replace(/\s+$/, '')};${rest ? ` ${rest}` : ''}`;
}

/** Replace the n-th (0-based) % specifier in the first "…" of the line. */
function replaceSpec(s: string, n: number, spec: string): string | null {
  const q = s.indexOf('"');
  const e = q >= 0 ? s.indexOf('"', q + 1) : -1;
  if (q < 0 || e < 0) return null;
  const fmt = s.slice(q + 1, e);
  let k = -1;
  const out = fmt.replace(/%([-+ 0#]*\d*(?:\.\d+)?)(lf|ld|l?[dfcsu])/g, (m, flags: string) => {
    k++;
    return k === n ? `%${flags}${spec}` : m;
  });
  return k >= n ? s.slice(0, q + 1) + out + s.slice(e) : null;
}

const SPEC: Record<string, string> = { int: 'd', float: 'f', double: 'lf', char: 'c' };

const COMMON_FUNCTIONS = 'printf scanf puts gets putchar getchar strlen strcpy strcat strcmp strrev toupper tolower isdigit isalpha sqrt pow abs malloc calloc free'.split(' ');

/** How many letters must change to turn a into b. */
function editDistance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/** printff → printf, sacnf → scanf, or one of the program's own functions. */
function closestFunction(lines: string[], name: string): string | null {
  const own = lines.map((l) => /^\s*(?:int|float|double|char|long|void)\s+\**\s*([A-Za-z_]\w*)\s*\(/.exec(l)?.[1]).filter((x): x is string => !!x && x !== 'main');
  let best: string | null = null;
  let bestD = 3;
  for (const f of [...own, ...COMMON_FUNCTIONS]) {
    const dist = editDistance(name.toLowerCase(), f);
    if (dist < bestD) {
      best = f;
      bestD = dist;
    }
  }
  return best && bestD <= (name.length > 4 ? 2 : 1) ? best : null;
}
const indentOf = (s: string) => /^\s*/.exec(s)![0];

/** A one-line title and a fix for a message of the small compiler. */
function fromMsg(lines: string[], m: CMsg, level: 'error' | 'hint'): ErrorHelp {
  const n = m.line + 1;
  const s = lines[m.line] ?? '';
  const t = m.text;
  let title = `Problem on line ${n}`;
  let fix: CodeFix | null = null;
  const name = /'([A-Za-z_]\w*)'/.exec(t)?.[1] ?? '';
  const near = /did you mean '([A-Za-z_]\w*)'/.exec(t)?.[1];

  if (t.startsWith('missing terminating "')) {
    title = `A " is missing on line ${n}`;
    const q = s.indexOf('"');
    const rest = s.slice(q + 1);
    // printf("x = %d\n, x);  → the quote goes before the first ", value"
    const args = /,\s*[&A-Za-z_(][^"]*\)\s*;\s*$/.exec(rest);
    const tail = /\s*\)\s*;\s*$/.exec(s) ?? /\s*;\s*$/.exec(s);
    const at = args ? q + 1 + args.index : tail ? tail.index : s.replace(/\s+$/, '').length;
    fix = one(lines, n, `${s.slice(0, at)}"${s.slice(at)}`);
  } else if (t.startsWith("expected ')'")) {
    title = `A ) is missing on line ${n}`;
    const open = (s.match(/\(/g) ?? []).length - (s.match(/\)/g) ?? []).length;
    const close = ')'.repeat(Math.max(1, open));
    const brace = /\s*\{\s*$/.exec(s);
    const semi = /\s*;\s*$/.exec(s);
    fix = one(lines, n, brace ? `${s.slice(0, brace.index)}${close}${s.slice(brace.index)}` : semi ? `${s.slice(0, semi.index)}${close}${s.slice(semi.index)}` : `${s.replace(/\s+$/, '')}${close}`);
  } else if (t.startsWith("expected ';' before ')'")) {
    title = `An extra ) on line ${n}`;
    let depth = 0;
    let cut = -1;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === '(') depth++;
      if (s[i] === ')') {
        if (depth === 0) {
          cut = i;
          break;
        }
        depth--;
      }
    }
    if (cut >= 0) fix = one(lines, n, s.slice(0, cut) + s.slice(cut + 1));
  } else if (t.startsWith("expected identifier or '(' before '}'")) {
    title = `An extra } on line ${n}`;
    if (s.trim() === '}') fix = { line: n, before: [s], after: [] };
  } else if (t.startsWith('expected declaration or statement at end of input')) {
    title = 'A } is missing';
  } else if (t.startsWith("expected ';'")) {
    title = `Line ${n} is missing its ;`;
    fix = one(lines, n, withSemicolon(s));
  } else if (t.startsWith('undefined reference')) {
    title = `There is no function called ${name}()`;
  } else if (t.includes('undeclared')) {
    title = `${name} was never created`;
    if (near) fix = one(lines, n, s.slice(0, m.col - 1) + s.slice(m.col - 1).replace(new RegExp(`\\b${name}\\b`), near));
  } else if (t.startsWith('implicit declaration of function')) {
    const def = lines.findIndex((l) => new RegExp(`^\\s*(?:static\\s+)?(?:int|float|double|char|long|void)\\s+\\**\\s*${name}\\s*\\(`).test(l) && !/;\s*$/.test(l));
    const guess = near ?? (def < 0 ? closestFunction(lines, name) : null);
    if (guess) {
      title = `${name}() is a spelling mistake`;
      fix = one(lines, n, s.replace(new RegExp(`\\b${name}\\s*\\(`), `${guess}(`));
      return { level, line: n, title, plain: `There is no function called ${name}(). It is a spelling mistake: you meant ${guess}().`, fix };
    } else if (def < 0) {
      title = `There is no function called ${name}()`;
    } else {
      title = `${name}() is used before C has seen it`;
      const main = lines.findIndex((l) => /\bint\s+main\s*\(/.test(l));
      if (main >= 0) fix = { line: main + 1, before: [lines[main]], after: [`${lines[def].trim().replace(/\s*\{\s*$/, '')};`, '', lines[main]] };
    }
  } else if (t.includes('-Wparentheses')) {
    title = `= where == was meant (line ${n})`;
    const open = s.indexOf('(');
    const close = s.lastIndexOf(')');
    if (open >= 0 && close > open) {
      const cond = s.slice(open, close + 1).replace(/([^=!<>])=([^=])/, '$1==$2');
      fix = one(lines, n, s.slice(0, open) + cond + s.slice(close + 1));
    }
  } else if (t.includes('-Wempty-body')) {
    title = `A ; ends the ${/^\s*(\w+)/.exec(s)?.[1] ?? 'line'} too early`;
    fix = one(lines, n, s.replace(/\)\s*;\s*$/, ')'));
  } else if (t.includes('-Wunused-value')) {
    title = `== where = was meant (line ${n})`;
    fix = one(lines, n, s.replace('==', '='));
  } else if (t.includes('-Wint-conversion')) {
    title = 'A char needs single quotes';
    fix = one(lines, n, s.replace(/=\s*"(\\?.)"/, "= '$1'"));
  } else if (t.includes('-Wformat')) {
    const arg = Number(/argument (\d+)/.exec(t)?.[1] ?? 0) - 2;
    const has = /has type '(\w+)( \*)?'/.exec(t);
    if (/^\s*.*\bscanf\b/.test(s) && has && !has[2]) {
      title = `scanf needs & (line ${n})`;
      fix = one(lines, n, `${s.slice(0, m.col - 1)}&${s.slice(m.col - 1)}`);
    } else if (has) {
      title = `Wrong % for this type (line ${n})`;
      const scan = /\bscanf\b/.test(s);
      const type = has[1] === 'double' && !scan ? 'float' : has[1];
      const spec = scan ? SPEC[type] : type === 'float' ? 'f' : 'd';
      if (spec && arg >= 0) fix = one(lines, n, replaceSpec(s, arg, spec));
    }
  } else if (t.includes('-Wuninitialized')) {
    title = `${name} has no starting value`;
    const at = Number(/created on line (\d+)/.exec(m.plain)?.[1] ?? 0);
    const d = lines[at - 1];
    if (d) {
      const re = new RegExp(`\\b${name}\\b(?!\\s*[=\\[])`);
      fix = one(lines, at, d.replace(re, `${name} = 0`));
    }
  } else if (t.includes('-Wimplicit-fallthrough')) {
    title = `break is missing (line ${n})`;
    fix = one(lines, n, [s, `${indentOf(s)}break;`]);
  } else if (t.includes('-Warray-compare')) {
    title = 'Compare strings with strcmp';
    const c = /\b([A-Za-z_]\w*)\s*(==|!=)\s*([A-Za-z_]\w*)\b/.exec(s);
    if (c) fix = one(lines, n, s.replace(c[0], `strcmp(${c[1]}, ${c[3]}) ${c[2]} 0`));
  } else if (t.includes('-Wmisleading-indentation')) {
    title = `Only one line is inside the ${/^\s*(?:\}\s*)?(\w+)/.exec(s)?.[1] ?? 'if'}`;
    const a = lines[m.line + 1];
    const b = lines[m.line + 2];
    if (a !== undefined && b !== undefined) fix = { line: n, before: [s, a, b], after: [`${s.replace(/\s+$/, '')} {`, a, b, `${indentOf(s)}}`] };
  } else if (t.includes('-Wreturn-type')) {
    title = 'The function gives nothing back';
  }
  return { level, line: n, title, plain: m.plain, fix };
}

function check(lines: string[]): CMsg[] {
  try {
    return compileCheck(lines);
  } catch {
    return [];
  }
}

/** Help for a run that stopped with an error. */
export function helpForError(lines: string[], error: string, errorLine: number | null): ErrorHelp {
  const semi = /^Missing ; on line (\d+)/.exec(error);
  if (semi) {
    const n = Number(semi[1]);
    return {
      level: 'error',
      line: n,
      title: `Line ${n} is missing its ;`,
      plain: 'In C every statement ends with a semicolon ;. Without it, C cannot tell where this statement stops and the next one starts.',
      fix: one(lines, n, withSemicolon(lines[n - 1] ?? '')),
    };
  }
  if (/INFINITE LOOP|too many steps|ran for too long/i.test(error))
    return {
      level: 'error',
      line: errorLine,
      title: 'The loop never stops',
      plain: 'The loop condition stays true for ever, so the program never finishes. Check that the loop variable changes in every round (for example i++), and that the change can make the condition false.',
      fix: null,
    };
  const amp = /scanf needs the address of (\w+)/.exec(error);
  if (amp && errorLine) {
    const s = lines[errorLine - 1] ?? '';
    const at = s.lastIndexOf(amp[1]);
    return {
      level: 'error',
      line: errorLine,
      title: `scanf needs &${amp[1]}`,
      plain: `scanf has to know WHERE ${amp[1]} lives in memory to put the number there. &${amp[1]} gives it that address.`,
      fix: at >= 0 ? one(lines, errorLine, `${s.slice(0, at)}&${s.slice(at)}`) : null,
    };
  }
  // what the small compiler says about the same line, or its first error
  const msgs = check(lines);
  let pick = msgs.find((m) => errorLine !== null && m.line === errorLine - 1 && m.level === 'error') ?? msgs.find((m) => m.level === 'error') ?? msgs.find((m) => errorLine !== null && m.line === errorLine - 1);
  // "undefined reference" comes with the compiler's own note just before it, which knows the spelling fix
  if (pick?.text.startsWith('undefined reference')) pick = msgs.find((m) => m.line === pick!.line && m.text.startsWith('implicit declaration')) ?? pick;
  if (pick) return fromMsg(lines, pick, 'error');
  return {
    level: 'error',
    line: errorLine,
    title: errorLine ? `Problem near line ${errorLine}` : 'Your program stopped',
    plain: error.replace(/^Error:\s*/, ''),
    fix: null,
  };
}

const HINTS = /-Wparentheses|-Wempty-body|-Wunused-value|-Wint-conversion|-Wformat|-Wuninitialized|-Wimplicit-fallthrough|-Warray-compare|-Wmisleading-indentation|-Wreturn-type/;

/** Mistakes a real compiler stops at, even when this playground's engine managed to run the program. */
const HARD = /^(missing terminating|expected '\)'|expected ';'|expected identifier or '\('|expected declaration or statement|implicit declaration of function)/;

/** A program that ran: is there a line a real compiler would refuse, or one that is legal C but very likely a mistake? */
export function hintForCode(lines: string[]): ErrorHelp | null {
  const msgs = check(lines);
  const hard = msgs.find((x) => x.level === 'error' && HARD.test(x.text));
  if (hard) {
    const h = fromMsg(lines, hard, 'hint');
    return { ...h, plain: `${h.plain} This playground guessed what you meant, but a real compiler (gcc, Turbo C) would stop here.` };
  }
  const m = msgs.find((x) => x.level === 'warning' && HINTS.test(x.text));
  return m ? fromMsg(lines, m, 'hint') : null;
}
