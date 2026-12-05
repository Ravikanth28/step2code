import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { SHEET } from '@/data/cheatsheet';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { allLessons } from '@/data/course';
import { WORKED } from '@/data/worked';
import { PRACTICE } from '@/data/practice';
import { TRACKS } from '@/data/gym/tracks';
import { DEBUG_TRACKS } from '@/data/debug/tracks';

interface Hit {
  kind: string;
  title: string;
  sub: string;
  to: string;
  /** all the words this item can be found by, in small letters */
  text: string;
}

const PAGES: Omit<Hit, 'text'>[] = [
  { kind: 'Page', title: 'Dashboard', sub: 'Your home page', to: '/app' },
  { kind: 'Page', title: 'C course', sub: 'All modules and lessons', to: '/app/learn' },
  { kind: 'Page', title: 'Logic gym', sub: 'Puzzles that train problem solving', to: '/app/logic' },
  { kind: 'Page', title: 'Daily logic puzzle', sub: 'Logic gym', to: '/app/logic/daily' },
  { kind: 'Page', title: 'Problems', sub: 'Worked examples and practice problems', to: '/app/problems' },
  { kind: 'Page', title: 'Debug lab', sub: 'Find and fix bugs', to: '/app/debug' },
  { kind: 'Page', title: 'C playground', sub: 'Write and run your own C code (compiler, run, editor)', to: '/app/playground' },
  { kind: 'Page', title: 'C cheat sheet', sub: 'All C syntax on one page: types, %d %f codes, loops, arrays, strings, pointers, structs, malloc', to: '/app/cheatsheet' },
  { kind: 'Page', title: 'Python playground', sub: 'Write and run Python', to: '/app/playground/python' },
  { kind: 'Page', title: 'My progress', sub: 'XP, level, streak and badges', to: '/app/progress' },
  { kind: 'Page', title: 'My programs', sub: 'Programs you saved', to: '/app/programs' },
  { kind: 'Page', title: 'My profile', sub: 'Your details, plan and password (account, settings)', to: '/app/profile' },
  { kind: 'Page', title: 'Plans', sub: 'Basic and Premium (pricing, upgrade, payment)', to: '/app/pricing' },
];

function buildIndex(): Hit[] {
  const hits: Omit<Hit, 'text'>[] = [
    ...allLessons.map((l) => ({ kind: 'Lesson', title: l.title, sub: `Module ${l.module.number}: ${l.module.title}`, to: `/app/learn/${l.slug}`, extra: `${l.summary} ${l.outcomes.join(' ')}` })),
    ...WORKED.map((w) => ({ kind: 'Problem', title: w.title, sub: `Worked example · ${w.level}`, to: `/app/problems/learn/${w.slug}`, extra: `${w.tagline} ${w.skills.join(' ')}` })),
    ...PRACTICE.map((p) => ({ kind: 'Problem', title: p.title, sub: `Practice problem ${p.n} · ${p.level}`, to: `/app/problems/practice/${p.slug}`, extra: p.skills.join(' ') })),
    ...TRACKS.map((t) => ({ kind: 'Logic', title: t.title, sub: `Logic gym · ${t.skill}`, to: `/app/logic/${t.id}`, extra: t.blurb })),
    ...DEBUG_TRACKS.map((d) => ({ kind: 'Debug', title: d.name, sub: 'Debug lab', to: `/app/debug/${d.id}`, extra: d.blurb })),
    ...SHEET.map((s) => ({ kind: 'Cheat sheet', title: s.title, sub: 'C cheat sheet', to: `/app/cheatsheet#cs-${s.id}`, extra: s.cards.map((c) => `${c.title} ${(c.rows ?? []).map((r) => r.code).join(' ')}`).join(' ') })),
    ...PAGES,
  ];
  return hits.map(({ extra, ...h }: Omit<Hit, 'text'> & { extra?: string }) => ({ ...h, text: `${h.title} ${h.sub} ${extra ?? ''}`.toLowerCase() }));
}

/** Best matches first: every word must appear; a match in the title counts most. */
function find(index: Hit[], q: string): Hit[] {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const scored: { h: Hit; s: number }[] = [];
  for (const h of index) {
    if (!words.every((w) => h.text.includes(w))) continue;
    const t = h.title.toLowerCase();
    let s = 0;
    for (const w of words) s += t.startsWith(w) ? 6 : new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(t) ? 4 : t.includes(w) ? 2 : 0;
    if (h.kind === 'Page') s += 1;
    scored.push({ h, s });
  }
  return scored.sort((a, b) => b.s - a.s).slice(0, 8).map((x) => x.h);
}

/** The search box in the top bar. Ctrl+K (or ⌘K, or /) jumps into it. */
export function SearchBox() {
  const nav = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const index = useMemo(buildIndex, []);
  const results = useMemo(() => find(index, q), [index, q]);
  const isMac = typeof navigator !== 'undefined' && /mac/i.test(navigator.platform);

  useEffect(() => {
    const key = (e: globalThis.KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
      if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault(); // stop the browser's own Ctrl+K (its address/search bar)
        input.current?.focus();
        input.current?.select();
        setOpen(true);
      } else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        input.current?.focus();
        setOpen(true);
      }
    };
    const click = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', key);
    document.addEventListener('mousedown', click);
    return () => {
      window.removeEventListener('keydown', key);
      document.removeEventListener('mousedown', click);
    };
  }, []);

  const go = (h: Hit) => {
    nav(h.to);
    setQ('');
    setOpen(false);
    input.current?.blur();
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === 'Enter' && results[sel]) {
      e.preventDefault();
      go(results[sel]);
    } else if (e.key === 'Escape') {
      setOpen(false);
      input.current?.blur();
    }
  };

  const showList = open && q.trim().length > 0;
  return (
    <div className="topbar-search" ref={box} role="search">
      <Search aria-hidden />
      <input
        ref={input}
        id="app-search"
        name="search"
        type="search"
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setSel(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKey}
        placeholder="Search lessons, problems and pages"
        aria-label="Search lessons, problems and pages"
        aria-expanded={showList}
        aria-controls="app-search-list"
        aria-activedescendant={showList && results[sel] ? `app-search-${sel}` : undefined}
        role="combobox"
        autoComplete="off"
        spellCheck={false}
      />
      <kbd aria-hidden>{isMac ? '⌘ K' : 'Ctrl K'}</kbd>
      {showList && (
        <ul className="search-pop" id="app-search-list" role="listbox">
          {results.length === 0 ? (
            <li className="search-none">No match for “{q.trim()}”. Try a shorter word, like “loop” or “array”.</li>
          ) : (
            results.map((h, i) => (
              <li
                key={h.to}
                id={`app-search-${i}`}
                role="option"
                aria-selected={i === sel}
                className={i === sel ? 'on' : ''}
                onMouseEnter={() => setSel(i)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  go(h);
                }}
              >
                <span className={`search-kind k-${h.kind.toLowerCase()}`}>{h.kind}</span>
                <span className="search-text">
                  <b>{h.title}</b>
                  <small>{h.sub}</small>
                </span>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
