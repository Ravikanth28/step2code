import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Reading and printing with loops": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Find the bug',
    q: 'This reads n numbers. What is wrong with the loop?',
    code: ['for (int i = 1; i <= n; i++) {', '    scanf("%d", &a[i]);', '}'],
    check: {
      type: 'points',
      points: [{ label: 'It should go from 0 to n - 1 (i = 0; i < n): a[0] is skipped and a[n] is out of bounds', any: [/i\s*=\s*0|from 0|start(s)? (at|from) 0|a\[0\]|i\s*<\s*n|n\s*-\s*1|out of bounds|a\[n\]/i] }],
    },
    answer: <p>Indexes go from <b>0 to n − 1</b>. This loop skips a[0] and writes a[n], which is out of bounds. Use <code>for (int i = 0; i &lt; n; i++)</code>.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int n, a[10];', 'scanf("%d", &n);', 'for (int i = 0; i < n; i++)', '    scanf("%d", &a[i]);', 'for (int i = n - 1; i >= 0; i--)', '    printf("%d ", a[i]);'],
    input: '4 1 2 3 4',
    check: { type: 'exact', answers: ['4 3 2 1'] },
    answer: <p><code>4 3 2 1</code>. n is 4, then 1 2 3 4 fill a[0] to a[3]; the second loop prints from a[3] down to a[0].</p>,
  },
  {
    kind: 'Explain',
    q: 'Why does scanf need &a[i], but printf uses just a[i]?',
    check: {
      type: 'points',
      points: [
        { label: 'scanf needs the address to store the value', any: [/scanf[\s\S]{0,60}(address|where|store|put|location)/i, /(address|location)[\s\S]{0,40}(store|put|scanf)/i] },
        { label: 'printf only needs the value to show it', any: [/printf[\s\S]{0,60}(value|show|print|display|read)/i, /value[\s\S]{0,40}printf/i] },
      ],
    },
    answer: <p><b>scanf</b> must know <b>where</b> to store the typed number, so it needs the address &amp;a[i]. <b>printf</b> only needs the <b>value</b> to show it.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a[5];', 'for (int i = 0; i < 5; i++)', '    a[i] = i * 3;', 'printf("%d", a[4]);'],
    check: { type: 'exact', answers: ['12'] },
    answer: <p><code>12</code>. The array becomes 0, 3, 6, 9, 12.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['float m[3] = {80.5, 90, 70.5};', 'float sum = 0;', 'for (int i = 0; i < 3; i++)', '    sum += m[i];', 'printf("%.1f", sum / 3);'],
    check: { type: 'exact', answers: ['80.3'] },
    answer: <p><code>80.3</code>. sum = 241, and 241 / 3 = 80.33…, shown with 1 decimal.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'rp-reverse-order',
    level: 'Easy',
    title: 'Print in reverse order',
    task: (
      <p>
        Read n, then n numbers into an array. Print them in reverse order on one line with a space after each.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '4 1 2 3 4', expect: '4 3 2 1 \n' },
      { input: '1 9', expect: '9 \n' },
      { input: '5 10 -3 7 0 2', expect: '2 0 7 -3 10 \n', hidden: true },
    ],
    hints: ['Read with for (i = 0; i < n; i++).', 'Print with for (i = n - 1; i >= 0; i--).'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, a[100];', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    for (int i = n - 1; i >= 0; i--) {', '        printf("%d ", a[i]);', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
  {
    id: 'rp-float-average',
    level: 'Medium',
    title: 'Average of n marks',
    task: (
      <p>
        Read n, then n marks (they can have decimals) into a float array. Print the average with 2 decimals: <code>Average: 80.33</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    float m[100], sum = 0;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '3 80.5 90 70.5', expect: 'Average: 80.33\n' },
      { input: '2 50 60', expect: 'Average: 55.00\n' },
      { input: '1 99.5', expect: 'Average: 99.50\n', hidden: true },
    ],
    hints: ['scanf("%f", &m[i]); in the loop, and add each to sum.', 'printf("Average: %.2f\\n", sum / n);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    float m[100], sum = 0;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%f", &m[i]);', '        sum += m[i];', '    }', '    printf("Average: %.2f\\n", sum / n);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'reading and printing arrays', selfCheck, programs };
