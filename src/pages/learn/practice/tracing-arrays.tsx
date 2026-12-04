import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Tracing arrays": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Running total. What does this print?',
    code: ['int a[4] = {1, 2, 3, 4};', 'for (int i = 1; i < 4; i++)', '    a[i] += a[i - 1];', 'for (int i = 0; i < 4; i++)', '    printf("%d ", a[i]);'],
    check: { type: 'exact', answers: ['1 3 6 10'] },
    answer: <p><code>1 3 6 10</code>. Each box adds the (already updated) box before it.</p>,
  },
  {
    kind: 'Trace',
    q: 'Rotate left by one. What does this print?',
    code: ['int a[4] = {1, 2, 3, 4};', 'int first = a[0];', 'for (int i = 0; i < 3; i++)', '    a[i] = a[i + 1];', 'a[3] = first;', 'for (int i = 0; i < 4; i++)', '    printf("%d ", a[i]);'],
    check: { type: 'exact', answers: ['2 3 4 1'] },
    answer: <p><code>2 3 4 1</code>. Everyone moves one place left, and the saved first value goes to the end.</p>,
  },
  {
    kind: 'Trace',
    q: 'Digits into a number. What does this print?',
    code: ['int d[3] = {3, 5, 2};', 'int num = 0;', 'for (int i = 0; i < 3; i++)', '    num = num * 10 + d[i];', 'printf("%d", num);'],
    check: { type: 'exact', answers: ['352'] },
    answer: <p><code>352</code>. num: 3 → 35 → 352.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a[5] = {3, 7, 4, 9, 5};', 'int c = 0;', 'for (int i = 0; i < 5; i++)', '    if (a[i] > 4)', '        c++;', 'printf("%d", c);'],
    check: { type: 'exact', answers: ['3'] },
    answer: <p><code>3</code>. 7, 9 and 5 are bigger than 4. (4 is not bigger than 4.)</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This adds n numbers but sometimes gives a strange total. Why?',
    code: ['for (int i = 0; i <= n; i++)', '    sum += a[i];'],
    check: {
      type: 'points',
      points: [{ label: 'i <= n reads a[n], one box past the end: use i < n', any: [/i\s*<\s*n\b(?!\s*=)|<=|one (extra|more)|a\[n\]|out of bounds|past the end|n\s*\+\s*1 (times|rounds)/i] }],
    },
    answer: <p><code>i &lt;= n</code> runs n + 1 rounds and reads <b>a[n]</b>, one box past the end (garbage). Use <code>i &lt; n</code>.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'ta-running-total',
    level: 'Easy',
    title: 'Running totals',
    task: (
      <p>
        Read n, then n numbers. Change the array so each box holds the total so far, and print it: for 1 2 3 4 print <code>1 3 6 10 </code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '4 1 2 3 4', expect: '1 3 6 10 \n' },
      { input: '3 5 5 5', expect: '5 10 15 \n' },
      { input: '1 7', expect: '7 \n', hidden: true },
    ],
    hints: ['After reading: for (i = 1; i < n; i++) a[i] += a[i - 1];', 'Start at i = 1: a[0] has nothing before it.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    for (int i = 1; i < n; i++) {', '        a[i] += a[i - 1];', '    }', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
  {
    id: 'ta-rotate-right',
    level: 'Medium',
    title: 'Rotate right by one',
    task: (
      <p>
        Read n, then n numbers. Move every number one place to the right; the last one comes round to the front. For 1 2 3 4 print <code>4 1 2 3 </code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '4 1 2 3 4', expect: '4 1 2 3 \n' },
      { input: '2 8 9', expect: '9 8 \n' },
      { input: '1 5', expect: '5 \n', hidden: true },
    ],
    hints: ['Save the last value first: int last = a[n - 1];', 'Shift from the END backwards: for (i = n - 1; i > 0; i--) a[i] = a[i - 1];', 'Then a[0] = last;'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    int last = a[n - 1];', '    for (int i = n - 1; i > 0; i--) {', '        a[i] = a[i - 1];', '    }', '    a[0] = last;', '    for (int i = 0; i < n; i++) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'tracing arrays', selfCheck, programs };
