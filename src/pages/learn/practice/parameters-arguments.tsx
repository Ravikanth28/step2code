import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Parameters and arguments": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'Expressions as arguments. What does this print?',
    code: ['#include <stdio.h>', '', 'void show(int a, int b) {', '    printf("%d %d", a, b);', '}', '', 'int main() {', '    show(2 + 1, 4 * 2);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['3 8'] },
    answer: <p><code>3 8</code>. Each argument is worked out first, then copied into a and b.</p>,
  },
  {
    kind: 'Explain',
    q: 'What is the difference between a parameter and an argument?',
    check: {
      type: 'points',
      points: [
        { label: 'A parameter is the variable in the function definition', any: [/parameter[\s\S]{0,60}(defin|header|declar|function (line|top|name)|receiv|variable)/i] },
        { label: 'An argument is the value passed in the call', any: [/argument[\s\S]{0,60}(call|pass|send|value|actual)/i] },
      ],
    },
    answer: <p>A <b>parameter</b> is the variable written in the function's definition, like <code>int x</code>. An <b>argument</b> is the actual value you pass in the call, like the 5 in <code>square(5)</code>.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'void repeat(int times, char c) {', '    for (int i = 0; i < times; i++)', '        printf("%c", c);', '}', '', 'int main() {', "    repeat(3, '#');", '    return 0;', '}'],
    check: { type: 'exact', answers: ['###'] },
    answer: <p><code>###</code>. times gets 3 and c gets '#'.</p>,
  },
  {
    kind: 'Trace',
    q: 'Matched by position, not by name. What does this print?',
    code: ['#include <stdio.h>', '', 'void diff(int a, int b) {', '    printf("%d", a - b);', '}', '', 'int main() {', '    int a = 10, b = 3;', '    diff(b, a);', '    return 0;', '}'],
    check: { type: 'exact', answers: ['-7'] },
    answer: <p><code>-7</code>. The first argument (b = 3) goes to the first parameter a, the second (a = 10) goes to b: 3 − 10.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'The compiler complains about this call. Why?',
    code: ['int area(int l, int w) {', '    return l * w;', '}', '', 'int main() {', '    printf("%d", area(5));', '    return 0;', '}'],
    check: {
      type: 'points',
      points: [{ label: 'area needs 2 arguments but gets only 1', any: [/two|2|missing|too few|only one|one argument|second|both/i] }],
    },
    answer: <p>area has <b>two</b> parameters, so every call must pass two arguments, like <code>area(5, 3)</code>. Here the second one is <b>missing</b>.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'pa-char-line',
    level: 'Easy',
    title: 'Draw a line of any character',
    task: (
      <p>
        Finish <code>void drawLine(int n, char c)</code> so it prints c n times and then a new line. main reads n and c.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'void drawLine(int n, char c) {', '', '}', '', 'int main() {', '    int n;', '    char c;', '    scanf("%d %c", &n, &c);', '    drawLine(n, c);', '    return 0;', '}'],
    tests: [
      { input: '5 *', expect: '*****\n' },
      { input: '3 #', expect: '###\n' },
      { input: '1 =', expect: '=\n', hidden: true },
    ],
    hints: ['for (int i = 0; i < n; i++) printf("%c", c);', 'Then printf("\\n");'],
    solution: ['#include <stdio.h>', '', 'void drawLine(int n, char c) {', '    for (int i = 0; i < n; i++) {', '        printf("%c", c);', '    }', '    printf("\\n");', '}', '', 'int main() {', '    int n;', '    char c;', '    scanf("%d %c", &n, &c);', '    drawLine(n, c);', '    return 0;', '}'],
  },
  {
    id: 'pa-table',
    level: 'Medium',
    title: 'Multiplication table',
    task: (
      <p>
        Write <code>void table(int n, int upto)</code> that prints lines like <code>7 x 1 = 7</code> for 1 up to upto. main reads n and upto and calls it.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write table(n, upto) here', '', 'int main() {', '    int n, upto;', '    scanf("%d %d", &n, &upto);', '', '    return 0;', '}'],
    tests: [
      { input: '7 3', expect: '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n' },
      { input: '2 1', expect: '2 x 1 = 2\n' },
      { input: '-3 2', expect: '-3 x 1 = -3\n-3 x 2 = -6\n', hidden: true },
    ],
    hints: ['void table(int n, int upto) { for (int i = 1; i <= upto; i++) … }', 'printf("%d x %d = %d\\n", n, i, n * i);'],
    solution: ['#include <stdio.h>', '', 'void table(int n, int upto) {', '    for (int i = 1; i <= upto; i++) {', '        printf("%d x %d = %d\\n", n, i, n * i);', '    }', '}', '', 'int main() {', '    int n, upto;', '    scanf("%d %d", &n, &upto);', '    table(n, upto);', '    return 0;', '}'],
  },
  {
    id: 'pa-rectangle',
    level: 'Medium',
    title: 'Rectangle of stars',
    task: (
      <p>
        Write <code>void rectangle(int rows, int cols)</code> that prints a rectangle of <code>*</code>. main reads rows and cols.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// write rectangle(rows, cols) here', '', 'int main() {', '    int r, c;', '    scanf("%d %d", &r, &c);', '', '    return 0;', '}'],
    tests: [
      { input: '2 4', expect: '****\n****\n' },
      { input: '3 1', expect: '*\n*\n*\n' },
      { input: '1 5', expect: '*****\n', hidden: true },
    ],
    hints: ['Two nested loops inside the function; new line after each row.', 'Call it with rectangle(r, c);'],
    solution: ['#include <stdio.h>', '', 'void rectangle(int rows, int cols) {', '    for (int i = 0; i < rows; i++) {', '        for (int j = 0; j < cols; j++) {', '            printf("*");', '        }', '        printf("\\n");', '    }', '}', '', 'int main() {', '    int r, c;', '    scanf("%d %d", &r, &c);', '    rectangle(r, c);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'parameters and arguments', selfCheck, programs };
