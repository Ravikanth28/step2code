import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Reading input with scanf": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'Why do we write & before the variable in scanf("%d", &age); ?',
    check: {
      type: 'points',
      points: [
        { label: '& gives the address (where the variable is in memory)', any: [/address|location|where[\s\S]{0,30}(memory|stored|is)|memory/i] },
        { label: 'so scanf can store (put) the typed value there', any: [/(store|put|save|keep|place|write|fill|change)/i] },
      ],
    },
    answer: <p><code>&amp;age</code> is the <b>address</b> of age: where the box is in memory. scanf needs it so it can <b>store</b> the typed value in that box.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This program crashes or reads nothing. What is wrong?',
    code: ['int n;', 'scanf("%d", n);'],
    check: {
      type: 'points',
      points: [{ label: 'The & is missing: it must be &n', any: [/&|ampersand|address/i] }],
    },
    answer: <p>The <b>&amp;</b> is missing. It must be <code>scanf("%d", &amp;n);</code> so scanf knows where n is.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a, b;', 'scanf("%d %d", &a, &b);', 'printf("%d", b - a);'],
    input: '10 25',
    check: { type: 'exact', answers: ['15'] },
    answer: <p><code>15</code>. The first number typed goes to a (10), the second to b (25), and 25 − 10 = 15.</p>,
  },
  {
    kind: 'Explain',
    q: 'Why do we often write a space before %c, like scanf(" %c", &ch); ?',
    check: {
      type: 'points',
      points: [
        { label: 'It skips the leftover Enter (newline) or spaces', any: [/(skip|ignore|eat|clear|remove|leave|consume|discard)/i, /left.?over|previous|before/i] },
        { label: 'which %c would otherwise read as the character', any: [/enter|new.?line|\\n|space|white.?space|blank/i] },
      ],
    },
    answer: <p>The space <b>skips</b> any leftover <b>Enter (newline)</b> or spaces from the earlier input. Without it, %c would read that Enter as the character.</p>,
  },
  {
    kind: 'Write a line',
    q: 'The variables int age; and float height; are declared. Write one scanf that reads both (age first).',
    check: {
      type: 'code',
      wrap: (line) => ['#include <stdio.h>', 'int main() {', '    int age;', '    float height;', `    ${line.trim()}`, '    printf("%d %.1f", age, height);', '    return 0;', '}'].join('\n'),
      tests: [
        { input: '19 5.6', expect: '19 5.6' },
        { input: '7 4.2', expect: '7 4.2' },
      ],
    },
    answer: <p>One format string, two specifiers in order, and an &amp; before each variable:</p>,
    answerCode: ['scanf("%d %f", &age, &height);'],
  },
];

const programs: TopicProgram[] = [
  {
    id: 'sc-sum-difference',
    level: 'Easy',
    title: 'Sum and difference',
    task: (
      <p>
        Read two numbers. Print <code>Sum = </code> and <code>Difference = </code> (first minus second) on two lines.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int a, b;', '    // read a and b', '', '    // print the sum and the difference', '', '    return 0;', '}'],
    tests: [
      { input: '10 5', expect: 'Sum = 15\nDifference = 5\n' },
      { input: '3 8', expect: 'Sum = 11\nDifference = -5\n' },
      { input: '0 0', expect: 'Sum = 0\nDifference = 0\n', hidden: true },
    ],
    hints: ['scanf("%d %d", &a, &b);', 'printf("Difference = %d\\n", a - b);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int a, b;', '    scanf("%d %d", &a, &b);', '    printf("Sum = %d\\n", a + b);', '    printf("Difference = %d\\n", a - b);', '    return 0;', '}'],
  },
  {
    id: 'sc-rectangle',
    level: 'Medium',
    title: 'Area and perimeter',
    task: (
      <p>
        Read the length and breadth of a rectangle (they can have decimals). Print <code>Area = </code> and <code>Perimeter = </code> with 2 decimal places.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    float l, b;', '', '    // read l and b, then print area and perimeter', '', '    return 0;', '}'],
    tests: [
      { input: '5 2.5', expect: 'Area = 12.50\nPerimeter = 15.00\n' },
      { input: '4 4', expect: 'Area = 16.00\nPerimeter = 16.00\n' },
      { input: '1.5 0.5', expect: 'Area = 0.75\nPerimeter = 4.00\n', hidden: true },
    ],
    hints: ['Read floats with %f: scanf("%f %f", &l, &b);', 'Area is l * b. Perimeter is 2 * (l + b).', 'printf("Area = %.2f\\n", l * b);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    float l, b;', '    scanf("%f %f", &l, &b);', '    printf("Area = %.2f\\n", l * b);', '    printf("Perimeter = %.2f\\n", 2 * (l + b));', '    return 0;', '}'],
  },
  {
    id: 'sc-initials',
    level: 'Medium',
    title: 'Your initials',
    task: (
      <p>
        Read two letters, the first letter of your name and of your surname, typed with a space or on two lines. Print them as <code>Initials: A.R.</code>
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char first, last;', '', '    // read the two letters, then print them', '', '    return 0;', '}'],
    tests: [
      { input: 'A R', expect: 'Initials: A.R.\n' },
      { input: 'M\nK', expect: 'Initials: M.K.\n' },
      { input: 'S S', expect: 'Initials: S.S.\n', hidden: true },
    ],
    hints: ['Put a space before each %c so the space or Enter between the letters is skipped.', 'scanf(" %c %c", &first, &last);', 'printf("Initials: %c.%c.\\n", first, last);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char first, last;', '    scanf(" %c %c", &first, &last);', '    printf("Initials: %c.%c.\\n", first, last);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'scanf', selfCheck, programs };
