import { useMemo, useState } from 'react';
import { ArrowRight, Check, Eye, Lightbulb, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { Robot } from '@/components/learn/Robot';
import { canSpeak, splitSentences, useSpeaker, useVoiceReady } from '@/lib/voice';
import { parseStory, UnderstandScene } from './Worked';

/**
 * Step 1 of a problem, done in the order a good student does it:
 *   1. Read   — the plain question (no colours yet), with Listen.
 *   2. Think  — Bit's three questions to ask about every detail.
 *   3. Pick   — the student sorts each detail: Input / Output / Not needed.
 *   4. Recap  — the animation replays the right sorting with the reason for each one.
 */
type Kind = 'in' | 'out' | 'no';
type Phase = 'read' | 'think' | 'pick' | 'done';
const LABEL = { in: 'Input', out: 'Output', no: 'Not needed' } as const;
const PHASES: { id: Phase; name: string }[] = [
  { id: 'read', name: 'Read' },
  { id: 'think', name: 'How to think' },
  { id: 'pick', name: 'You pick' },
  { id: 'done', name: 'Check' },
];

/** a hint that pushes in the right direction without saying the answer */
const nudge = (kind: Kind, tries: number) =>
  tries < 2
    ? 'Not this one. Ask: if this detail changed, would the answer change?'
    : kind === 'out'
      ? 'Hint: read the last line of the question again. What does it ask us to find or print?'
      : kind === 'in'
        ? 'Hint: change this number or word in your head. Does the final answer change? Then the program must know it.'
        : 'Hint: change this in your head. If the answer stays exactly the same, the program never needs it.';

export function UnderstandPick({ story, passed = false, onPass, allowSkip = false }: { story: string; passed?: boolean; onPass?: () => void; allowSkip?: boolean }) {
  const segs = useMemo(() => parseStory(story), [story]);
  const marks = segs.filter((s) => s.kind);
  const plain = segs.map((s) => s.text).join('');
  const sentences = useMemo(() => splitSentences(plain), [plain]);

  const [phase, setPhase] = useState<Phase>(passed ? 'done' : 'read');
  const [pick, setPick] = useState<Record<number, Kind>>({});
  const [checked, setChecked] = useState(false);
  const [tries, setTries] = useState<Record<number, number>>({});
  const [focus, setFocus] = useState<number | null>(null);
  const speaker = useSpeaker();
  useVoiceReady();

  const go = (p: Phase) => {
    speaker.stop();
    setPhase(p);
  };
  const allPicked = Object.keys(pick).length === marks.length;
  const wrong = marks.filter((m) => pick[m.k!] !== m.kind).length;
  const stepAt = PHASES.findIndex((p) => p.id === phase);

  return (
    <div className="up">
      <ol className="up-steps" aria-label="Step 1 in four parts">
        {PHASES.map((p, i) => (
          <li key={p.id} className={i === stepAt ? 'cur' : i < stepAt ? 'done' : ''}>
            <span>{i < stepAt ? <Check /> : i + 1}</span> {p.name}
          </li>
        ))}
      </ol>

      {phase === 'read' && (
        <div className="up-card">
          <div className="up-say">
            <Robot mood={speaker.speaking ? 'talk' : 'wave'} size={56} />
            <p>
              <b>First, just read.</b> Don't think about code yet. Read the whole question once, slowly. Tap <b>Listen</b> if you want me to read it to you.
            </p>
          </div>
          <p className="up-question">
            {sentences.map((s, i) => (
              <span key={i} className={speaker.sentence === i ? 'reading' : ''}>
                {s}{' '}
              </span>
            ))}
          </p>
          <div className="row up-actions">
            {canSpeak() && (
              <button className="btn btn-ghost btn-sm" onClick={() => speaker.toggle(plain)} aria-pressed={speaker.speaking}>
                {speaker.speaking ? <VolumeX /> : <Volume2 />} {speaker.speaking ? 'Stop' : 'Listen'}
              </button>
            )}
            <button className="btn btn-primary" onClick={() => go('think')}>
              I have read it <ArrowRight />
            </button>
          </div>
        </div>
      )}

      {phase === 'think' && (
        <div className="up-card">
          <div className="up-say">
            <Robot mood="think" size={56} />
            <p>
              <b>How to understand a question.</b> Every detail in a question is one of three things. For each detail, ask yourself:
            </p>
          </div>
          <div className="up-rules">
            <div className="up-rule k-out">
              <b>Output</b>
              <span>What must the program find or print at the end? Usually the last line of the question.</span>
            </div>
            <div className="up-rule k-in">
              <b>Input</b>
              <span>If this detail changed, would the answer change? Yes → the program must know it.</span>
            </div>
            <div className="up-rule k-no">
              <b>Not needed</b>
              <span>Names, places and story words. Change them and the answer stays the same → ignore them.</span>
            </div>
          </div>
          <p className="text-sm muted up-tip">Small trick: change the detail in your head (for example 5 → 7, or "Ravi" → "Meena") and see if the answer moves.</p>
          <div className="row up-actions">
            <button className="btn btn-ghost btn-sm" onClick={() => go('read')}>
              Read again
            </button>
            <button className="btn btn-primary" onClick={() => go('pick')}>
              Now I'll pick <ArrowRight />
            </button>
          </div>
        </div>
      )}

      {phase === 'pick' && (
        <div className="up-card">
          <div className="up-say">
            <Robot mood={checked && wrong === 0 ? 'happy' : 'idle'} size={56} />
            <p>
              <b>Your turn.</b> The dashed words are the details. Sort each one: <b>Input</b>, <b>Output</b> or <b>Not needed</b>.
            </p>
          </div>
          <p className="we-story up-story">
            {segs.map((s, i) =>
              s.kind ? (
                <mark key={i} className={`we-mark ${pick[s.k!] ? `k-${pick[s.k!]}` : ''} ${focus === s.k ? 'cur' : ''}`}>
                  {s.text}
                </mark>
              ) : (
                <span key={i}>{s.text}</span>
              ),
            )}
          </p>
          <div className="pr-sort">
            {marks.map((m) => {
              const k = m.k!;
              const state = checked && pick[k] ? (pick[k] === m.kind ? 'ok' : 'bad') : '';
              return (
                <div key={k} className={`pr-sort-row ${state}`} onMouseEnter={() => setFocus(k)} onMouseLeave={() => setFocus(null)} onFocus={() => setFocus(k)}>
                  <span className="pr-detail">"{m.text}"</span>
                  <div className="seg">
                    {(['in', 'out', 'no'] as const).map((c) => (
                      <button
                        key={c}
                        className={pick[k] === c ? 'on' : ''}
                        onClick={() => {
                          setPick((prev) => ({ ...prev, [k]: c }));
                          setChecked(false);
                        }}
                      >
                        {LABEL[c]}
                      </button>
                    ))}
                  </div>
                  {state && (
                    <span className={`pr-why ${state}`}>
                      {state === 'ok' ? `✓ ${m.why}` : `✗ ${nudge(m.kind!, tries[k] ?? 0)}`}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <div className="row up-actions">
            <button
              className="btn btn-primary"
              disabled={!allPicked}
              onClick={() => {
                setChecked(true);
                const t = { ...tries };
                marks.forEach((m) => {
                  if (pick[m.k!] !== m.kind) t[m.k!] = (t[m.k!] ?? 0) + 1;
                });
                setTries(t);
                if (wrong === 0) onPass?.();
              }}
            >
              <Check /> Check my sorting
            </button>
            {!allPicked && <span className="text-sm muted">Choose for every detail first ({Object.keys(pick).length}/{marks.length}).</span>}
            {checked && wrong > 0 && (
              <span className="text-sm up-wrong">
                <Lightbulb /> {wrong} to fix. Change the red ones and check again.
              </span>
            )}
            {allowSkip && !(checked && wrong === 0) && (
              <button className="btn btn-ghost btn-sm" style={{ marginLeft: 'auto' }} onClick={() => go('done')}>
                <Eye /> Just show me
              </button>
            )}
          </div>
          {checked && wrong === 0 && (
            <div className="row up-actions">
              <span className="up-right">
                <Check /> All sorted right!
              </span>
              <button className="btn btn-primary" onClick={() => go('done')}>
                See it explained <ArrowRight />
              </button>
            </div>
          )}
        </div>
      )}

      {phase === 'done' && (
        <div className="up-card">
          <div className="up-say">
            <Robot mood="celebrate" size={56} />
            <p>
              <b>Here is the sorting, one detail at a time,</b> with the reason for each. Compare it with yours.
            </p>
          </div>
          <UnderstandScene story={story} />
          <div className="row up-actions">
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setPick({});
                setChecked(false);
                setTries({});
                go('read');
              }}
            >
              <RotateCcw /> Do step 1 again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
