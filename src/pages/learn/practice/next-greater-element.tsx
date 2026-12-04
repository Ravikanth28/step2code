import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Next greater element": written self-check questions and programs.
const NG = (cmp: string) => [
  'void nextGreater(int a[], int n, int ans[]) {',
  '    int st[50];',
  '    int top = -1;',
  '    for (int i = n - 1; i >= 0; i--) {',
  `        while (top >= 0 && st[top] ${cmp} a[i])`,
  '            top--;',
  '        ans[i] = (top >= 0) ? st[top] : -1;',
  '        st[++top] = a[i];',
  '    }',
  '}',
];
const prog = (cmp: string, vals: number[]) => ['#include <stdio.h>', '', ...NG(cmp), '', 'int main() {', `    int a[] = {${vals.join(', ')}};`, `    int ans[${vals.length}];`, `    nextGreater(a, ${vals.length}, ans);`, `    for (int i = 0; i < ${vals.length}; i++)`, '        printf("%d ", ans[i]);', '    return 0;', '}'];

const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: prog('<=', [4, 2, 7, 3, 5]),
    check: { type: 'exact', answers: ['7 7 -1 5 -1'] },
    answer: <p><code>7 7 -1 5 -1</code>. Nothing to the right of 7 or 5 is bigger, so they get −1.</p>,
  },
  {
    kind: 'Trace',
    q: 'Same code, the array is 3 2 1. What does it print?',
    code: prog('<=', [3, 2, 1]),
    check: { type: 'exact', answers: ['-1 -1 -1'] },
    answer: <p><code>-1 -1 -1</code>. "Next greater" looks only to the <b>right</b>, and every number to the right is smaller.</p>,
  },
  {
    kind: 'Explain',
    q: <>When <code>a[i]</code> arrives, the code throws away every smaller-or-equal number on the stack. Why will those numbers never be an answer again?</>,
    check: {
      type: 'points',
      points: [{ label: 'a[i] is bigger and nearer (to the left of them): anyone further left meets a[i] first, so a[i] blocks them', any: [/block|hide|in front|nearer|closer|first|before them|stands? (in front|between)|bigger and (closer|nearer|before)|(left|earlier)[\s\S]{0,40}(see|meet|reach)[\s\S]{0,20}a\[i\]/i] }],
    },
    answer: <p>a[i] is <b>bigger</b> and <b>nearer</b>: it sits to their left. Anyone further left looking right meets a[i] first, so a[i] <b>blocks</b> them. A thrown-away number can never be "the next greater" again.</p>,
  },
  {
    kind: 'Explain',
    q: 'There is a while loop inside the for loop. Why is the whole thing still O(n)?',
    check: {
      type: 'points',
      points: [{ label: 'Each number is pushed once and popped at most once, so the while loop runs at most n times in total', any: [/(push|pushed)[\s\S]{0,30}once|(pop|popped)[\s\S]{0,30}(once|at most)|at most (once|n)|n times in total|total[\s\S]{0,30}n|each (number|element)[\s\S]{0,40}(once|one time)/i] }],
    },
    answer: <p>Each number is <b>pushed once</b> and <b>popped at most once</b>. So over the whole run the while loop pops at most n times: about 2n steps in total, O(n).</p>,
  },
  {
    kind: 'Find the bug',
    q: <>This version pops with <code>&lt;</code> instead of <code>&lt;=</code>. What does it print for 2 2 3?</>,
    code: prog('<', [2, 2, 3]),
    check: { type: 'exact', answers: ['2 3 -1'] },
    answer: <p><code>2 3 -1</code>, but the right answer is <code>3 3 -1</code>. An equal 2 stays on the stack and is given as "greater". Equal numbers must be thrown away too: use <code>&lt;=</code>.</p>,
  },
];

const READ = ['    int n;', '    scanf("%d", &n);', '    int a[50], ans[50];', '    for (int i = 0; i < n; i++)', '        scanf("%d", &a[i]);'];
const PRINT_ANS = ['    for (int i = 0; i < n; i++)', '        printf("%d ", ans[i]);', '    printf("\\n");'];

const programs: TopicProgram[] = [
  {
    id: 'ng-next-greater',
    level: 'Medium',
    title: 'Next greater element',
    task: (
      <p>
        Read n numbers. For each one print the first bigger number to its right, or −1. Use a stack and walk from the right (O(n)).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '', ...PRINT_ANS, '    return 0;', '}'],
    tests: [
      { input: '5  4 2 7 3 5', expect: '7 7 -1 5 -1 \n' },
      { input: '3  1 2 3', expect: '2 3 -1 \n' },
      { input: '3  2 2 3', expect: '3 3 -1 \n', hidden: true },
      { input: '1  9', expect: '-1 \n', hidden: true },
      { input: '6  6 5 4 3 2 10', expect: '10 10 10 10 10 -1 \n', hidden: true },
    ],
    hints: ['for i from n - 1 down to 0: pop while the top is <= a[i].', 'ans[i] = top >= 0 ? st[top] : -1; then push a[i].'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int st[50];', '    int top = -1;', '    for (int i = n - 1; i >= 0; i--) {', '        while (top >= 0 && st[top] <= a[i])', '            top--;', '        ans[i] = (top >= 0) ? st[top] : -1;', '        st[++top] = a[i];', '    }', ...PRINT_ANS, '    return 0;', '}'],
  },
  {
    id: 'ng-next-smaller',
    level: 'Easy',
    title: 'Next smaller element',
    task: (
      <p>
        The mirror problem: for each number print the first <b>smaller</b> number to its right, or −1. Only the pop test changes.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '', ...PRINT_ANS, '    return 0;', '}'],
    tests: [
      { input: '5  4 2 7 3 5', expect: '2 -1 3 -1 -1 \n' },
      { input: '3  3 2 1', expect: '2 1 -1 \n' },
      { input: '3  1 2 3', expect: '-1 -1 -1 \n', hidden: true },
      { input: '4  5 5 1 6', expect: '1 1 -1 -1 \n', hidden: true },
    ],
    hints: ['Same as next greater, but pop while the top is >= a[i].'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int st[50];', '    int top = -1;', '    for (int i = n - 1; i >= 0; i--) {', '        while (top >= 0 && st[top] >= a[i])', '            top--;', '        ans[i] = (top >= 0) ? st[top] : -1;', '        st[++top] = a[i];', '    }', ...PRINT_ANS, '    return 0;', '}'],
  },
  {
    id: 'ng-stock-span',
    level: 'Hard',
    title: 'Stock span',
    task: (
      <p>
        Prices for n days. The <b>span</b> of a day is how many days in a row, ending today, had a price ≤ today's. <code>100 80 60 70 60 75 85</code> gives <code>1 1 1 2 1 4 6</code>. Walk from the <b>left</b> and keep a stack of <b>indexes</b>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', ...READ, '', ...PRINT_ANS, '    return 0;', '}'],
    tests: [
      { input: '7  100 80 60 70 60 75 85', expect: '1 1 1 2 1 4 6 \n' },
      { input: '3  1 2 3', expect: '1 2 3 \n' },
      { input: '3  3 2 1', expect: '1 1 1 \n', hidden: true },
      { input: '4  5 5 5 5', expect: '1 2 3 4 \n', hidden: true },
    ],
    hints: ['Pop while a[st[top]] <= a[i]. The index left on top is the last bigger day to the left.', 'span = top >= 0 ? i - st[top] : i + 1. Then push i.'],
    solution: ['#include <stdio.h>', '', 'int main() {', ...READ, '    int st[50];', '    int top = -1;', '    for (int i = 0; i < n; i++) {', '        while (top >= 0 && a[st[top]] <= a[i])', '            top--;', '        ans[i] = (top >= 0) ? i - st[top] : i + 1;', '        st[++top] = i;', '    }', ...PRINT_ANS, '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'next greater element', selfCheck, programs };
