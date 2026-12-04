import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Nested loops": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'How many times is "*" printed?',
    code: ['for (int i = 1; i <= 3; i++) {', '    for (int j = 1; j <= 4; j++) {', '        printf("*");', '    }', '}'],
    check: { type: 'exact', answers: ['12', '12 times', 'twelve'] },
    answer: <p><b>12</b>. For each of the 3 outer rounds, the inner loop runs 4 times: 3 × 4 = 12.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print? (Write each line, separated by spaces or new lines.)',
    code: ['for (int i = 1; i <= 3; i++) {', '    for (int j = 1; j <= i; j++) {', '        printf("*");', '    }', '    printf("\\n");', '}'],
    check: { type: 'exact', answers: ['* ** ***'] },
    answer: <p>A triangle: <code>*</code>, <code>**</code>, <code>***</code>. The inner loop runs i times, so each row has one more star.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['for (int i = 1; i <= 2; i++) {', '    for (int j = 1; j <= 3; j++) {', '        printf("%d", i * j);', '    }', '    printf(" ");', '}'],
    check: { type: 'exact', answers: ['123 246'] },
    answer: <p><code>123 246</code>. Row i = 1: 1, 2, 3. Row i = 2: 2, 4, 6.</p>,
  },
  {
    kind: 'Trace',
    q: 'How many times does the inner printf run?',
    code: ['for (int i = 0; i < 4; i++) {', '    for (int j = 0; j < i; j++) {', '        printf("x");', '    }', '}'],
    check: { type: 'exact', answers: ['6', '6 times', 'six'] },
    answer: <p><b>6</b>. The inner loop runs i times: 0 + 1 + 2 + 3 = 6.</p>,
  },
  {
    kind: 'Explain',
    q: 'In a nested loop, the inner loop has a break. Which loop does it stop?',
    check: {
      type: 'points',
      points: [{ label: 'Only the inner loop; the outer loop carries on', any: [/inner|inside|nearest|innermost|only the (loop|one) it is in/i] }],
    },
    answer: <p>Only the <b>inner</b> loop (the one the break is in). The outer loop continues with its next round.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'ns-rectangle',
    level: 'Easy',
    title: 'Rectangle of stars',
    task: (
      <p>
        Read the number of rows and columns. Print a rectangle of <code>*</code>, like this for 2 rows and 3 columns: <code>***</code> on two lines.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int rows, cols;', '    scanf("%d %d", &rows, &cols);', '', '    return 0;', '}'],
    tests: [
      { input: '2 3', expect: '***\n***\n' },
      { input: '3 1', expect: '*\n*\n*\n' },
      { input: '1 5', expect: '*****\n', hidden: true },
    ],
    hints: ['Outer loop: one round per row. Inner loop: one star per column.', 'After the inner loop, printf("\\n"); to start the next row.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int rows, cols;', '    scanf("%d %d", &rows, &cols);', '    for (int i = 1; i <= rows; i++) {', '        for (int j = 1; j <= cols; j++) {', '            printf("*");', '        }', '        printf("\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'ns-times-grid',
    level: 'Medium',
    title: 'Times table grid',
    task: (
      <>
        <p>
          Read n. Print an n × n grid where row i, column j shows i × j, each number with <code>%4d</code> so the columns line up. For n = 3:
        </p>
        <pre>{'   1   2   3\n   2   4   6\n   3   6   9'}</pre>
      </>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '', '    return 0;', '}'],
    tests: [
      { input: '3', expect: '   1   2   3\n   2   4   6\n   3   6   9\n' },
      { input: '1', expect: '   1\n' },
      { input: '4', expect: '   1   2   3   4\n   2   4   6   8\n   3   6   9  12\n   4   8  12  16\n', hidden: true },
    ],
    hints: ['printf("%4d", i * j); inside the inner loop.', 'printf("\\n"); after the inner loop.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    for (int i = 1; i <= n; i++) {', '        for (int j = 1; j <= n; j++) {', '            printf("%4d", i * j);', '        }', '        printf("\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'nested loops', selfCheck, programs };
