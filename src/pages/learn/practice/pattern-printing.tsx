import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Pattern printing": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print? (Write each row, separated by spaces or new lines.)',
    code: ['for (int i = 3; i >= 1; i--) {', '    for (int j = 1; j <= i; j++) {', '        printf("*");', '    }', '    printf("\\n");', '}'],
    check: { type: 'exact', answers: ['*** ** *'] },
    answer: <p>An inverted triangle: <code>***</code>, <code>**</code>, <code>*</code>. i counts down, so each row has one star fewer.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print? (Write each row, separated by spaces or new lines.)',
    code: ['for (int i = 1; i <= 3; i++) {', '    for (int j = 1; j <= i; j++) {', '        printf("%d", j);', '    }', '    printf("\\n");', '}'],
    check: { type: 'exact', answers: ['1 12 123'] },
    answer: <p><code>1</code>, <code>12</code>, <code>123</code>. Each row prints j, which counts from 1 up to the row number.</p>,
  },
  {
    kind: 'Trace',
    q: 'Same loops, but it prints i instead of j. What does it print now?',
    code: ['for (int i = 1; i <= 3; i++) {', '    for (int j = 1; j <= i; j++) {', '        printf("%d", i);', '    }', '    printf("\\n");', '}'],
    check: { type: 'exact', answers: ['1 22 333'] },
    answer: <p><code>1</code>, <code>22</code>, <code>333</code>. i stays the same for the whole row.</p>,
  },
  {
    kind: 'Explain',
    q: 'In a pyramid of n rows, how many spaces and how many stars go in row i?',
    code: ['  *', ' ***', '*****'],
    check: {
      type: 'points',
      points: [
        { label: 'Spaces: n - i', any: [/n\s*[-−]\s*i/i] },
        { label: 'Stars: 2 × i - 1', any: [/2\s*[*×]?\s*i\s*[-−]\s*1|2i\s*-\s*1|i\s*\*\s*2\s*-\s*1|odd/i] },
      ],
    },
    answer: <p>Row i has <b>n − i</b> spaces, then <b>2 × i − 1</b> stars (1, 3, 5 …). For n = 3, row 1: 2 spaces and 1 star.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This should print a triangle, but all the stars come out on one line. What is missing?',
    code: ['for (int i = 1; i <= 3; i++) {', '    for (int j = 1; j <= i; j++) {', '        printf("*");', '    }', '}'],
    check: {
      type: 'points',
      points: [{ label: 'A printf("\\n") after the inner loop, inside the outer loop', any: [/\\n|new ?line|next line|line break/i] }],
    },
    answer: <p>A <b>new line</b> at the end of each row: put <code>printf("\n");</code> after the inner loop, inside the outer loop.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'pt-right-triangle',
    level: 'Easy',
    title: 'Right triangle',
    task: (
      <p>
        Read n. Print a right triangle of stars with n rows: row 1 has 1 star, row n has n stars.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '3', expect: '*\n**\n***\n' },
      { input: '1', expect: '*\n' },
      { input: '5', expect: '*\n**\n***\n****\n*****\n', hidden: true },
    ],
    hints: ['The inner loop runs j from 1 to i.', 'printf("\\n"); after each row.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        for (int j = 1; j <= i; j++) {', '            printf("*");', '        }', '        printf("\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'pt-floyd',
    level: 'Medium',
    title: "Floyd's triangle",
    task: (
      <>
        <p>Read n. Print n rows, counting on from row to row, with one space between numbers. For n = 3:</p>
        <pre>{'1\n2 3\n4 5 6'}</pre>
      </>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n, num = 1;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '3', expect: '1\n2 3\n4 5 6\n' },
      { input: '1', expect: '1\n' },
      { input: '4', expect: '1\n2 3\n4 5 6\n7 8 9 10\n', hidden: true },
    ],
    hints: ['Keep one counter num that never resets: print it, then num++.', 'Print a space before every number except the first in a row (if (j > 1) printf(" ");).'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n, num = 1;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        for (int j = 1; j <= i; j++) {', '            if (j > 1) {', '                printf(" ");', '            }', '            printf("%d", num);', '            num++;', '        }', '        printf("\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'pt-pyramid',
    level: 'Hard',
    title: 'Pyramid',
    task: (
      <>
        <p>Read n. Print a pyramid of n rows: row i has n − i spaces and then 2 × i − 1 stars. For n = 3:</p>
        <pre>{'  *\n ***\n*****'}</pre>
      </>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '3', expect: '  *\n ***\n*****\n' },
      { input: '1', expect: '*\n' },
      { input: '4', expect: '   *\n  ***\n *****\n*******\n', hidden: true },
    ],
    hints: ['Two inner loops in each row: first the spaces, then the stars.', 'for (int s = 1; s <= n - i; s++) printf(" ");', 'for (int j = 1; j <= 2 * i - 1; j++) printf("*");'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        for (int s = 1; s <= n - i; s++) {', '            printf(" ");', '        }', '        for (int j = 1; j <= 2 * i - 1; j++) {', '            printf("*");', '        }', '        printf("\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'patterns', selfCheck, programs };
