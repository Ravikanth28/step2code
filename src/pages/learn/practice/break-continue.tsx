import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "break and continue": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'What is the difference between break and continue inside a loop?',
    check: {
      type: 'points',
      points: [
        { label: 'break stops the whole loop (leaves it)', any: [/break[\s\S]{0,60}(stop|exit|leave|end|come out|out of|terminat|whole)/i] },
        { label: 'continue skips the rest of this round and goes to the next round', any: [/continue[\s\S]{0,60}(skip|next|ignore|jump|rest|remaining)/i] },
      ],
    },
    answer: <p><b>break</b> stops the whole loop at once. <b>continue</b> skips only the rest of this round and goes on with the next round.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['for (int i = 1; i <= 5; i++) {', '    if (i == 3)', '        break;', '    printf("%d ", i);', '}'],
    check: { type: 'exact', answers: ['1 2'] },
    answer: <p><code>1 2</code>. At i = 3 the loop ends before printing.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['for (int i = 1; i <= 5; i++) {', '    if (i == 3)', '        continue;', '    printf("%d ", i);', '}'],
    check: { type: 'exact', answers: ['1 2 4 5'] },
    answer: <p><code>1 2 4 5</code>. Only the round with i = 3 is skipped; the loop goes on.</p>,
  },
  {
    kind: 'Trace',
    q: 'Both together. What does this print?',
    code: ['for (int i = 1; i <= 10; i++) {', '    if (i % 3 == 0)', '        continue;', '    if (i == 8)', '        break;', '    printf("%d ", i);', '}'],
    check: { type: 'exact', answers: ['1 2 4 5 7'] },
    answer: <p><code>1 2 4 5 7</code>. 3 and 6 are skipped by continue; at 8 break stops the loop.</p>,
  },
  {
    kind: 'Trace',
    q: 'break inside a nested loop. What does this print?',
    code: ['for (int i = 1; i <= 3; i++) {', '    for (int j = 1; j <= 3; j++) {', '        if (j == 2)', '            break;', '        printf("%d%d ", i, j);', '    }', '}'],
    check: { type: 'exact', answers: ['11 21 31'] },
    answer: <p><code>11 21 31</code>. break leaves only the <b>inner</b> loop. The outer loop still goes on for i = 2 and 3.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'bc-sum-until-zero',
    level: 'Easy',
    title: 'Stop at 0',
    task: (
      <p>
        Use <code>while (1)</code> and <code>break</code>: keep reading numbers and adding them; when the user types 0, stop. Print <code>Total: 12</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int x, total = 0;', '    while (1) {', '        scanf("%d", &x);', '        // stop when x is 0, else add it', '    }', '    printf("Total: %d\\n", total);', '    return 0;', '}'],
    tests: [
      { input: '3 4 5 0', expect: 'Total: 12\n' },
      { input: '0', expect: 'Total: 0\n' },
      { input: '-5 5 9 0', expect: 'Total: 9\n', hidden: true },
    ],
    hints: ['if (x == 0) break;', 'After the if: total += x;'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int x, total = 0;', '    while (1) {', '        scanf("%d", &x);', '        if (x == 0) {', '            break;', '        }', '        total += x;', '    }', '    printf("Total: %d\\n", total);', '    return 0;', '}'],
  },
  {
    id: 'bc-ignore-invalid',
    level: 'Medium',
    title: 'Ignore invalid marks',
    task: (
      <p>
        Read n, then n marks. Marks below 0 or above 100 are typing mistakes: skip them with <code>continue</code>. Print <code>Valid: 3, Total: 210</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, m, valid = 0, total = 0;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '5 70 -4 60 150 80', expect: 'Valid: 3, Total: 210\n' },
      { input: '2 0 100', expect: 'Valid: 2, Total: 100\n' },
      { input: '3 101 -1 200', expect: 'Valid: 0, Total: 0\n', hidden: true },
    ],
    hints: ['if (m < 0 || m > 100) continue;', 'After that if, the mark is valid: valid++; total += m;'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, m, valid = 0, total = 0;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        scanf("%d", &m);', '        if (m < 0 || m > 100) {', '            continue;', '        }', '        valid++;', '        total += m;', '    }', '    printf("Valid: %d, Total: %d\\n", valid, total);', '    return 0;', '}'],
  },
  {
    id: 'bc-first-negative',
    level: 'Medium',
    title: 'Find the first negative',
    task: (
      <p>
        Read n, then n numbers. Print the position (1, 2, 3 …) of the first negative number, like <code>First negative at 3</code>, and stop looking. If there is none, print <code>No negative</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, x, pos = 0;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '5 4 8 -2 7 -9', expect: 'First negative at 3\n' },
      { input: '3 1 2 3', expect: 'No negative\n' },
      { input: '1 -6', expect: 'First negative at 1\n', hidden: true },
    ],
    hints: ['When x < 0: remember pos = i; then break;', 'After the loop, pos is still 0 if nothing was found.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, x, pos = 0;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        scanf("%d", &x);', '        if (x < 0) {', '            pos = i;', '            break;', '        }', '    }', '    if (pos > 0) {', '        printf("First negative at %d\\n", pos);', '    } else {', '        printf("No negative\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'break and continue', selfCheck, programs };
