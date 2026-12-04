import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Tracing loops": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Trace it on paper. What does this print?',
    code: ['int s = 0;', 'for (int i = 1; i <= 3; i++) {', '    s += i;', '}', 'printf("%d", s);'],
    check: { type: 'exact', answers: ['6'] },
    answer: <p><code>6</code>. Round 1: s = 1. Round 2: s = 3. Round 3: s = 6.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int p = 1;', 'for (int i = 1; i <= 5; i++) {', '    p *= 2;', '}', 'printf("%d", p);'],
    check: { type: 'exact', answers: ['32'] },
    answer: <p><code>32</code>. p doubles 5 times: 2, 4, 8, 16, 32.</p>,
  },
  {
    kind: 'Trace',
    q: 'Two variables change every round. What does this print?',
    code: ['int a = 1, b = 20;', 'while (a < b) {', '    a *= 2;', '    b -= 3;', '}', 'printf("%d %d", a, b);'],
    check: { type: 'exact', answers: ['16 8'] },
    answer: (
      <p>
        <code>16 8</code>. (a, b): (1, 20) → (2, 17) → (4, 14) → (8, 11) → (16, 8). Now 16 &lt; 8 is false.
      </p>
    ),
  },
  {
    kind: 'Trace',
    q: 'Off-by-one check: how many times does the body of  for (i = 0; i <= 10; i++)  run?',
    check: { type: 'exact', answers: ['11', '11 times', 'eleven'] },
    answer: <p><b>11</b>: i = 0, 1, 2 … 10. Both 0 and 10 are included. With &lt; 10 it would be 10 times.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['for (int i = 1; i <= 10; i += 3) {', '    printf("%d ", i);', '}'],
    check: { type: 'exact', answers: ['1 4 7 10'] },
    answer: <p><code>1 4 7 10</code>. i jumps by 3; the next value 13 is more than 10, so it stops.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'tr-trace-table',
    level: 'Easy',
    title: 'Print your own trace table',
    task: (
      <p>
        Read n. Add 1 + 2 + … + n, and after each round print a line like <code>i=2 sum=3</code>, so the program shows its own trace table.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, sum = 0;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '3', expect: 'i=1 sum=1\ni=2 sum=3\ni=3 sum=6\n' },
      { input: '1', expect: 'i=1 sum=1\n' },
      { input: '5', expect: 'i=1 sum=1\ni=2 sum=3\ni=3 sum=6\ni=4 sum=10\ni=5 sum=15\n', hidden: true },
    ],
    hints: ['for (int i = 1; i <= n; i++) { sum += i; printf(...); }', 'printf("i=%d sum=%d\\n", i, sum);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, sum = 0;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        sum += i;', '        printf("i=%d sum=%d\\n", i, sum);', '    }', '    return 0;', '}'],
  },
  {
    id: 'tr-step-countdown',
    level: 'Easy',
    title: 'Count down in steps',
    task: (
      <p>
        Read a start number and a step. Print the start, then keep subtracting the step, as long as the number is more than 0. One line, a space after each. For 10 and 3: <code>10 7 4 1 </code>
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int x, step;', '    scanf("%d %d", &x, &step);', '', '    return 0;', '}'],
    tests: [
      { input: '10 3', expect: '10 7 4 1 \n' },
      { input: '6 2', expect: '6 4 2 \n' },
      { input: '5 10', expect: '5 \n', hidden: true },
    ],
    hints: ['for (; x > 0; x -= step) or a while loop with x -= step; at the end of each round.', 'Print \\n after the loop.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int x, step;', '    scanf("%d %d", &x, &step);', '    while (x > 0) {', '        printf("%d ", x);', '        x -= step;', '    }', '    printf("\\n");', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'tracing loops', selfCheck, programs };
