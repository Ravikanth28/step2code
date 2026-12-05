import { useState } from 'react';
import { pendingCount, useQuizState } from '@/lib/quizStore';
import { course } from '@/data/course';
import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Bug, Crown, Flame, GraduationCap, Puzzle, Sparkles, Target, Trophy, Zap, RotateCcw } from 'lucide-react';
import { Breadcrumbs, Card } from '@/components/ui/Card';
import { BarChart, ProgressBars, Segmented } from '@/components/charts/Charts';
import { HeroBot } from '@/components/learn/HeroBot';
import { dayOf, XP_PER_LEVEL } from '@/lib/progress';
import { useStudent } from '@/lib/session';
import { useStats, type Area } from '@/lib/stats';
import { daysLeft, PLAN_NAME } from '@/lib/api';
import { PlanStatus } from './Pricing';
import { PayNotice } from '@/components/pay/PayNotice';
import { PRACTICE } from '@/data/practice';
import { AssignmentsCard } from '@/components/assign/AssignmentsCard';

export const DAILY_GOAL = 100;
const AREA_ICON = { course: GraduationCap, problems: Puzzle, logic: Brain, debug: Bug };

/** A progress ring (0–1). */
export function Ring({ value, size = 64, stroke = 7, label }: { value: number; size?: number; stroke?: number; label?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg className="ring" width={size} height={size} style={{ width: size, height: size }} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label ?? `${Math.min(100, Math.round(value * 100))}%`}>
      <circle cx={size / 2} cy={size / 2} r={r} className="ring-bg" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} className="ring-fg" strokeWidth={stroke} strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(1, value))} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle">
        {Math.min(100, Math.round(value * 100))}%
      </text>
    </svg>
  );
}

/** XP per day for the last n days, oldest first. */
export function lastDays(days: Record<string, number>, n: number) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (n - 1 - i));
    return { key: dayOf(d), label: d.toLocaleDateString(undefined, { weekday: 'short' }), date: d, xp: days[dayOf(d)] ?? 0 };
  });
}

function AreaCard({ a }: { a: Area }) {
  const Icon = AREA_ICON[a.key];
  return (
    <Link to={a.to} className={`dash-area ${a.key}`}>
      <span className="dash-area-icon">
        <Icon />
      </span>
      <div>
        <b>{a.name}</b>
        <span className="muted text-sm">
          {a.done} / {a.total} {a.key === 'course' ? 'lessons' : a.key === 'problems' ? 'problems' : a.key === 'logic' ? 'puzzles' : 'done'}
        </span>
      </div>
      <Ring value={a.total ? a.done / a.total : 0} size={56} stroke={6} label={`${a.name}: ${a.done} of ${a.total}`} />
    </Link>
  );
}

export function DashboardPage() {
  const s = useStats();
  const { user, settings } = useStudent();

  const h = new Date().getHours();
  const hello = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  const today = s.days[dayOf()] ?? 0;
  const week = lastDays(s.days, 7);
  const [range, setRange] = useState<'7' | '30'>('7');
  const rangeDays = range === '7' ? week : lastDays(s.days, 30);
  const AREA_COLOR = { course: 'var(--chart-1)', problems: 'var(--chart-2)', logic: 'var(--chart-4)', debug: 'var(--chart-3)' };
  const nextProblem = PRACTICE.find((p) => (s.practice[p.slug]?.done.length ?? 0) < 6);
  const brandNew = s.xp === 0;
  const quiz = useQuizState();
  const fixMod = course.find((m) => pendingCount(m.id, quiz) > 0);

  return (
    <div className="stack dash v2">
      <Breadcrumbs crumbs={['Dashboard']} />
      <PayNotice />
      <header className="dash-welcome">
        <div className="dash-welcome-text">
          <span className={`dash-welcome-plan ${user.plan}`}>{PLAN_NAME[user.plan]} plan</span>
          <h1>
            {hello}, {user.name.split(' ')[0]} <span className="dash-wave" aria-hidden>👋</span>
          </h1>
          <p>{brandNew ? 'Welcome to Step2Code! Start with the first lesson: it takes about 10 minutes.' : s.streak > 1 ? `You are on a ${s.streak}-day streak. Keep it going today!` : 'A little practice every day beats a lot once a week.'}</p>
          <div className="dash-head-actions">
            {s.nextLesson ? (
              <Link to={`/app/learn/${s.nextLesson.slug}`} className="btn dash-welcome-btn">
                {brandNew ? 'Start lesson 1' : 'Continue'}: {s.nextLesson.title} <ArrowRight />
              </Link>
            ) : (
              <Link to="/app/debug" className="btn dash-welcome-btn">
                Course finished. Try the Bug Hunt <ArrowRight />
              </Link>
            )}
            <Link to="/app/logic/daily" className="btn dash-welcome-ghost">
              <Brain /> Daily workout
            </Link>
          </div>
        </div>
        <div className="dash-welcome-bot">
          <HeroBot cheer={today >= DAILY_GOAL} size={165} />
        </div>
        <div className={`dash-welcome-goal ${today >= DAILY_GOAL ? 'done' : ''}`}>
          <Ring value={today / DAILY_GOAL} size={104} stroke={10} label={`Today's goal: ${today} of ${DAILY_GOAL} XP`} />
          <b>Today&apos;s goal</b>
          <small>
            {Math.min(today, DAILY_GOAL)} / {DAILY_GOAL} XP{today >= DAILY_GOAL ? ' ✓ done!' : ''}
          </small>
        </div>
      </header>
      <AssignmentsCard />

      {settings.paywall && (user.planExpired || (user.plan !== 'free' && daysLeft(user.planExpiresAt) <= 7)) && (
        <Link to="/app/pricing" className="plan-status-link">
          <PlanStatus user={user} />
        </Link>
      )}

      <div className="dash-strip" role="list" aria-label="Your numbers">
        <div className="dash-stat" role="listitem">
          <small>
            <Zap /> Total XP
          </small>
          <b>{s.xp}</b>
        </div>
        <div className="dash-stat" role="listitem">
          <small>
            <Flame /> Day streak
          </small>
          <b>
            {s.streak}
            <em>{s.streak === 1 ? ' day' : ' days'}</em>
          </b>
        </div>
        <div className="dash-stat" role="listitem">
          <small>
            <Trophy /> Level
          </small>
          <b>{s.level}</b>
          <span className="dash-stat-bar" title={`${s.levelXp} of ${XP_PER_LEVEL} XP to the next level`}>
            <span style={{ width: `${(s.levelXp / XP_PER_LEVEL) * 100}%` }} />
          </span>
        </div>
        <div className="dash-stat" role="listitem">
          <small>
            <Target /> Lessons done
          </small>
          <b>
            {s.lessonsDone}
            <em> / {s.areas[0].total}</em>
          </b>
        </div>
      </div>

      <div className="dash-areas">
        {s.areas.map((a) => (
          <AreaCard key={a.key} a={a} />
        ))}
      </div>

      <div className="dash-grid">
        <Card
          title={range === '7' ? 'This week' : 'Last 30 days'}
          subtitle={`XP you earned each day · ${rangeDays.reduce((a, d) => a + d.xp, 0)} XP in total`}
          action={<Segmented label="Days to show" value={range} onChange={setRange} options={[['7', '7 days'], ['30', '30 days']]} />}
        >
          <BarChart data={rangeDays.map((d) => ({ label: range === '7' ? d.label : d.date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }), title: d.date.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' }), value: d.xp }))} name="XP" unit="XP" goal={DAILY_GOAL} goalLabel={`daily goal ${DAILY_GOAL} XP`} height={210} />
          <p className="muted text-xs" style={{ margin: 0 }}>
            Green bars reached the daily goal of {DAILY_GOAL} XP.
          </p>
        </Card>

        <Card title="Progress by area" subtitle="How much of each part you have finished">
          <ProgressBars rows={s.areas.map((a) => ({ label: a.name, done: a.done, total: a.total, color: AREA_COLOR[a.key] }))} />
        </Card>
      </div>

      <div className="dash-grid">
        <section className="dash-plain">
          <h2 className="dash-h2">Up next</h2>
          <p className="dash-sub">One step in each area</p>
          <div className="dash-next">
            {fixMod && (
              <Link to={`/app/learn/review/${fixMod.id}`} className="dash-next-fix">
                <RotateCcw />
                <span>
                  <b>Fix your mistakes: Module {fixMod.number}</b>
                  <small>{pendingCount(fixMod.id, quiz)} quiz question{pendingCount(fixMod.id, quiz) === 1 ? '' : 's'} to get right</small>
                </span>
                <ArrowRight />
              </Link>
            )}
            {s.nextLesson && (
              <Link to={`/app/learn/${s.nextLesson.slug}`}>
                <GraduationCap />
                <span>
                  <b>{s.nextLesson.title}</b>
                  <small>
                    Lesson · Module {s.nextLesson.module.number}: {s.nextLesson.module.title}
                  </small>
                </span>
                <ArrowRight />
              </Link>
            )}
            {nextProblem && (
              <Link to={`/app/problems/practice/${nextProblem.slug}`}>
                <Puzzle />
                <span>
                  <b>{nextProblem.title}</b>
                  <small>
                    Problem {nextProblem.n} · {nextProblem.level}
                  </small>
                </span>
                <ArrowRight />
              </Link>
            )}
            <Link to="/app/logic/daily">
              <Brain />
              <span>
                <b>Daily logic workout</b>
                <small>5 quick puzzles</small>
              </span>
              <ArrowRight />
            </Link>
            <Link to="/app/debug/output">
              <Bug />
              <span>
                <b>Predict the output</b>
                <small>Placement-style debugging</small>
              </span>
              <ArrowRight />
            </Link>
          </div>
        </section>

        <section className="dash-plain">
          <h2 className="dash-h2">Recent activity</h2>
          <p className="dash-sub">Your latest XP</p>
          {s.log.length === 0 ? (
            <p className="muted text-sm">
              Nothing yet. Finish a lesson or solve a puzzle and it will show here.
            </p>
          ) : (
            <div className="dash-log">
              {s.log.slice(0, 6).map((l) => (
                <div key={l.id + l.at}>
                  <span className="dash-log-xp">+{l.xp}</span>
                  <span>{l.reason}</span>
                  <small className="muted">{new Date(l.at).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</small>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {settings.paywall && user.plan !== 'premium' && (
          <section className="dash-upgrade">
            <Crown />
            <h3>{user.plan === 'free' ? 'Unlock the full course' : 'Go Premium'}</h3>
            <p>{user.plan === 'free' ? `Basic (₹${settings.prices.basic}) opens every lesson and problem. Premium (₹${settings.prices.premium}) adds Logic gym and Bug Hunt with interview prep.` : `Add Logic gym, all of Bug Hunt and the mock tests for ₹${settings.prices.premium - settings.prices.basic} more.`}</p>
            <Link to="/app/pricing" className="btn btn-on-brand">
              See plans <ArrowRight />
            </Link>
          </section>
      )}

      {user.plan === 'premium' && (
        <p className="text-sm muted dash-thanks">
          <Sparkles /> You have Premium: everything is unlocked. Thank you for supporting Step2Code!
        </p>
      )}
    </div>
  );
}
