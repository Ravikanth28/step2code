import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, Copy, Play, Printer, Search, X } from 'lucide-react';
import { PageHeader } from '@/components/ui/Card';
import { highlight } from '@/lib/highlight';
import { createProgram } from '@/lib/programStore';
import { SHEET, type SheetCard, type SheetSection, type SyntaxRow } from '@/data/cheatsheet';
import { allLessons } from '@/data/course';

/** Live demo at the top: pick a type and watch its value travel from the variable box into the printf output. */
const DEMO = [
  { type: 'int', name: 'age', value: '18', spec: '%d', label: 'Age', shown: '18', what: 'a whole number' },
  { type: 'float', name: 'price', value: '49.5', spec: '%.2f', label: 'Price', shown: '49.50', what: 'a decimal number (2 digits after the point)' },
  { type: 'char', name: 'grade', value: "'A'", spec: '%c', label: 'Grade', shown: 'A', what: 'one character' },
  { type: 'char[]', name: 'name', value: '"Ravi"', spec: '%s', label: 'Name', shown: 'Ravi', what: 'a string (a word)' },
];

function PrintfDemo() {
  const [k, setK] = useState(0);
  const d = DEMO[k];
  const decl = d.type === 'char[]' ? `char ${d.name}[20] = ${d.value};` : `${d.type} ${d.name} = ${d.value};`;
  return (
    <section className="cs-demo" aria-label="How printf fills in a value">
      <div className="cs-demo-head">
        <b>How printf works</b>
        <div className="cs-demo-pick" role="tablist" aria-label="Pick a type">
          {DEMO.map((x, i) => (
            <button key={x.type} role="tab" aria-selected={i === k} className={i === k ? 'on' : ''} onClick={() => setK(i)}>
              {x.type}
            </button>
          ))}
        </div>
      </div>
      <div className="cs-demo-flow" key={k}>
        <div className="cs-demo-step">
          <small>1. The variable</small>
          <div className="cs-demo-box">
            <span className="cs-demo-type">{d.type}</span>
            <span className="cs-demo-name">{d.name}</span>
            <span className="cs-demo-value">{d.value}</span>
          </div>
          <code className="cs-mono">{highlight(decl)}</code>
        </div>
        <ArrowRight className="cs-demo-arrow" aria-hidden />
        <div className="cs-demo-step">
          <small>2. printf has a seat for it</small>
          <code className="cs-mono cs-demo-printf">
            {highlight(`printf("${d.label}: `)}
            <mark className="cs-spec">{d.spec}</mark>
            {highlight(`\\n", ${d.name});`)}
          </code>
          <p>
            <b>{d.spec}</b> means {d.what}.
          </p>
        </div>
        <ArrowRight className="cs-demo-arrow" aria-hidden />
        <div className="cs-demo-step">
          <small>3. The screen shows</small>
          <div className="cs-demo-out">
            {d.label}: <span className="cs-demo-val">{d.shown}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function CopyBtn({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="cs-tool"
      aria-label="Copy the code"
      onClick={() => {
        void navigator.clipboard?.writeText(text).then(() => {
          setOk(true);
          window.setTimeout(() => setOk(false), 1500);
        });
      }}
    >
      {ok ? <Check aria-hidden /> : <Copy aria-hidden />} {ok ? 'Copied' : 'Copy'}
    </button>
  );
}

/** The shape of a statement, piece by piece: each part in its own coloured box with plain words under it. */
function SyntaxDiagram({ rows }: { rows: SyntaxRow[] }) {
  return (
    <div className="sx" aria-label="Syntax">
      <span className="sx-tag">Syntax</span>
      {rows.map((r, i) => {
        let n = 0;
        return (
          <div key={i} className="sx-row">
            {r.name && <span className="sx-name">{r.name}</span>}
            <div className="sx-parts">
              {r.parts.map((p, j) =>
                p.l ? (
                  <span key={j} className={`sx-part t${n++ % 6}`}>
                    <code>{p.c}</code>
                    <small>{p.l}</small>
                  </span>
                ) : (
                  <span key={j} className="sx-punct">
                    {p.c}
                  </span>
                ),
              )}
            </div>
            {r.read && <p className="sx-read">{r.read}</p>}
          </div>
        );
      })}
    </div>
  );
}

function Card({ c, onTry }: { c: SheetCard; onTry: (c: SheetCard) => void }) {
  return (
    <article className="cs-card">
      <h3>{c.title}</h3>
      {c.say && <p className="cs-say">{c.say}</p>}
      {c.syntax && <SyntaxDiagram rows={c.syntax} />}
      {c.code && (
        <div className="cs-panel">
          <div className="cs-panel-bar">
            <span className="cs-panel-dots" aria-hidden>
              <i />
              <i />
              <i />
            </span>
            <span className="cs-panel-name">{c.run ? 'program.c' : 'C'}</span>
            <CopyBtn text={c.code.join('\n')} />
            {c.run && (
              <button type="button" className="cs-tool try" title="Open in the C playground" onClick={() => onTry(c)}>
                <Play aria-hidden /> Try it
              </button>
            )}
          </div>
          <pre className="cs-pre">
            {c.code.map((l, i) => (
              <span key={i} className="cs-line">
                {l ? highlight(l) : ' '}
              </span>
            ))}
          </pre>
          {c.output && (
            <div className="cs-out">
              <span>Output</span>
              <pre>{c.output}</pre>
            </div>
          )}
        </div>
      )}
      {c.rows && (
        <dl className="cs-rows">
          {c.rows.map((r) => (
            <div key={r.code}>
              <dt>{r.code}</dt>
              <dd>{r.means}</dd>
            </div>
          ))}
        </dl>
      )}
      {c.wrong && (
        <div className="cs-fix">
          <div className="bad">
            <X aria-hidden />
            <span className="cs-mono">{c.wrong}</span>
          </div>
          <div className="good">
            <Check aria-hidden />
            <span className="cs-mono">{c.right}</span>
          </div>
        </div>
      )}
      {c.tip && (
        <p className="cs-tip">
          <b>Tip</b> {c.tip}
        </p>
      )}
    </article>
  );
}

const cardText = (c: SheetCard) => [c.title, c.say, c.tip, c.wrong, c.right, c.output, ...(c.code ?? []), ...(c.rows ?? []).flatMap((r) => [r.code, r.means]), ...(c.syntax ?? []).flatMap((r) => [r.read, ...r.parts.flatMap((x) => [x.c, x.l])])].join(' ').toLowerCase();

export function CheatSheetPage() {
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const [msg, setMsg] = useState('');
  const [active, setActive] = useState(SHEET[0].id);
  const { hash } = useLocation();
  const lessonTitle = useMemo(() => new Map(allLessons.map((l) => [l.slug, l.title])), []);

  const shown: SheetSection[] = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return SHEET;
    return SHEET.map((s) => ({ ...s, cards: s.title.toLowerCase().includes(words.join(' ')) ? s.cards : s.cards.filter((c) => words.every((w) => cardText(c).includes(w))) })).filter((s) => s.cards.length);
  }, [q]);

  // opened from search with #cs-<section>: scroll to that section
  useEffect(() => {
    if (!hash) return;
    // wait a moment so the page has its final height before jumping
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' }), 120);
    return () => window.clearTimeout(t);
  }, [hash]);

  // light up the section being read in the contents list
  useEffect(() => {
    const els = shown.map((s) => document.getElementById(`cs-${s.id}`)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (top) setActive(top.target.id.slice(3));
      },
      { rootMargin: '-120px 0px -60% 0px' },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [shown]);

  // on small screens the contents list is one sideways row: keep the lit chip in view
  useEffect(() => {
    const toc = document.querySelector<HTMLElement>('.cs-toc');
    const on = toc?.querySelector<HTMLElement>('button.on');
    if (!toc || !on || toc.scrollWidth <= toc.clientWidth) return;
    toc.scrollLeft = on.offsetLeft - toc.offsetLeft - 12;
  }, [active]);

  const tryIt = (c: SheetCard) => {
    const name = createProgram(`Cheat sheet: ${c.title}`.slice(0, 40), c.code!.join('\n'), c.title.includes('scanf') ? '5 7' : '');
    if (name) nav('/app/playground');
    else setMsg('Your program list is full (40). Delete one in My programs, then try again.');
  };
  const go = (id: string) => document.getElementById(`cs-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="cs">
      <PageHeader
        crumbs={['C cheat sheet']}
        title="C syntax cheat sheet"
        description="All the C rules on one page. Search it, copy code, or press Try it to run an example in the playground."
        actions={
          <button className="btn btn-secondary" onClick={() => window.print()}>
            <Printer aria-hidden /> Print
          </button>
        }
      />

      <PrintfDemo />

      <div className="cs-layout">
        <aside className="cs-side">
          <label className="cs-search">
            <Search aria-hidden />
            <input type="search" placeholder="Search: scanf, %f, strcmp…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the cheat sheet" />
            {q && (
              <button type="button" onClick={() => setQ('')} aria-label="Clear the search">
                <X aria-hidden />
              </button>
            )}
          </label>
          <nav className="cs-toc" aria-label="Sections">
            {shown.map((s) => (
              <button key={s.id} type="button" className={`tone-${s.tone} ${active === s.id ? 'on' : ''}`} onClick={() => go(s.id)}>
                <span className="cs-num">{String(SHEET.indexOf(SHEET.find((x) => x.id === s.id)!) + 1).padStart(2, '0')}</span>
                {s.title}
                {q && <small>{s.cards.length}</small>}
              </button>
            ))}
          </nav>
        </aside>

        <div className="cs-main">
          {msg && (
            <p className="auth-error" role="alert">
              {msg}
            </p>
          )}
          {shown.length === 0 && (
            <div className="cs-empty">
              Nothing found for "<b>{q}</b>". Try a shorter word, like <code>scanf</code> or <code>%d</code>.
            </div>
          )}
          {shown.map((s) => {
            const n = SHEET.findIndex((x) => x.id === s.id) + 1;
            return (
              <section key={s.id} id={`cs-${s.id}`} className={`cs-section tone-${s.tone}`}>
                <header className="cs-section-head">
                  <span className="cs-badge">{String(n).padStart(2, '0')}</span>
                  <h2>{s.title}</h2>
                  {s.lesson && lessonTitle.has(s.lesson) && (
                    <Link to={`/app/learn/${s.lesson}`} className="cs-lesson">
                      <BookOpen aria-hidden /> {lessonTitle.get(s.lesson)}
                    </Link>
                  )}
                </header>
                <div className="cs-cols">
                  {s.cards.map((c) => (
                    <Card key={c.title} c={c} onTry={tryIt} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
