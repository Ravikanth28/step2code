import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "while loop": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int n = 3;', 'while (n > 0) {', '    printf("%d ", n);', '    n--;', '}', 'printf("Go");'],
    check: { type: 'exact', answers: ['3 2 1 Go'] },
    answer: <p><code>3 2 1 Go</code>. n is 3, 2, 1; at 0 the loop stops and "Go" is printed once.</p>,
  },
  {
    kind: 'Trace',
    q: 'Money doubles every year. What does this print?',
    code: ['int m = 100, years = 0;', 'while (m < 1000) {', '    m *= 2;', '    years++;', '}', 'printf("%d %d", years, m);'],
    check: { type: 'exact', answers: ['4 1600'] },
    answer: <p><code>4 1600</code>. 100 → 200 → 400 → 800 → 1600: 4 years. 1600 &lt; 1000 is false, so it stops.</p>,
  },
  {
    kind: 'Explain',
    q: 'When is while a better choice than for?',
    check: {
      type: 'points',
      points: [{ label: 'When you do not know how many rounds in advance (it repeats until something happens)', any: [/(know|fixed|sure|known|decided?)[\s\S]{0,40}(how many|times|rounds|count|number of)|(how many|number of) (times|rounds)[\s\S]{0,30}(unknown|not known|not fixed)|until|depends on|user (types|enters|gives)/i] }],
    },
    answer: <p>Use <b>while</b> when you <b>don't know in advance</b> how many rounds there will be, e.g. "keep reading until the user types 0". for is neat when you count a known number of rounds.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This program hangs forever. Why?',
    code: ['while (n > 0);', '{', '    n--;', '}'],
    check: {
      type: 'points',
      points: [{ label: 'The ; after while ( ) makes an empty loop, so n-- never runs', any: [/semi.?colon|;/i] }],
    },
    answer: <p>The <b>semicolon</b> after <code>while (n &gt; 0)</code> is the whole (empty) loop body. n-- is outside it and never runs, so n &gt; 0 stays true forever. Remove the <code>;</code>.</p>,
  },
  {
    kind: 'Write a program',
    q: 'Write a full program: keep reading numbers until the user types 0, then print their sum.',
    check: {
      type: 'code',
      numbers: true,
      tests: [
        { input: '3 4 5 0', expect: '12' },
        { input: '0', expect: '0' },
        { input: '10 -2 0', expect: '8' },
      ],
    },
    answer: <p>Read once before the loop, and again at the end of each round:</p>,
    answerCode: ['#include <stdio.h>', 'int main() {', '    int x, sum = 0;', '    scanf("%d", &x);', '    while (x != 0) {', '        sum += x;', '        scanf("%d", &x);', '    }', '    printf("Sum = %d\\n", sum);', '    return 0;', '}'],
  },
];

const programs: TopicProgram[] = [
  {
    id: 'wh-double-money',
    level: 'Easy',
    title: 'Double the money',
    task: (
      <p>
        Read an amount and a target. The amount doubles every year. Print how many years it takes to reach <b>at least</b> the target, like <code>Years: 4</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int amount, target, years = 0;', '    scanf("%d %d", &amount, &target);', '', '    return 0;', '}'],
    tests: [
      { input: '100 1000', expect: 'Years: 4\n' },
      { input: '500 1000', expect: 'Years: 1\n' },
      { input: '1000 1000', expect: 'Years: 0\n', hidden: true },
    ],
    hints: ['Keep doubling while amount < target.', 'Each round: amount *= 2; years++;'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int amount, target, years = 0;', '    scanf("%d %d", &amount, &target);', '    while (amount < target) {', '        amount *= 2;', '        years++;', '    }', '    printf("Years: %d\\n", years);', '    return 0;', '}'],
  },
  {
    id: 'wh-powers-of-2',
    level: 'Easy',
    title: 'Powers of 2 up to n',
    task: (
      <p>
        Read n. Print 1, 2, 4, 8 … (each the double of the one before) as long as they are not more than n, on one line with a space after each.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, p = 1;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '20', expect: '1 2 4 8 16 \n' },
      { input: '1', expect: '1 \n' },
      { input: '64', expect: '1 2 4 8 16 32 64 \n', hidden: true },
    ],
    hints: ['while (p <= n) { printf("%d ", p); p *= 2; }', 'Print \\n once after the loop.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, p = 1;', '    scanf("%d", &n);', '    while (p <= n) {', '        printf("%d ", p);', '        p *= 2;', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'while loop', selfCheck, programs };
