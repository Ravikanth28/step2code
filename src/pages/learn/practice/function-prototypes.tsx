import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Prototypes and program structure": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Explain',
    q: 'Why do we need a prototype when a function is written below main?',
    check: {
      type: 'points',
      points: [{ label: 'The compiler reads top to bottom, so it must know the name, return type and parameters before the call', any: [/top|order|before|above|first|earlier|declar|implicit|unknown|not (seen|defined)|reads? (the file|from|line)/i] }],
    },
    answer: <p>The compiler reads the file <b>from top to bottom</b>. The prototype tells it the function's name, return type and parameters <b>before</b> main calls it.</p>,
  },
  {
    kind: 'Write a line',
    q: <>Write the prototype for <code>float avg(int a, int b) {'{'} … {'}'}</code>.</>,
    check: { type: 'exact', answers: ['float avg(int a, int b);', 'float avg(int, int);'] },
    answer: <p><code>float avg(int a, int b);</code> (the names may be left out: <code>float avg(int, int);</code>). It is the first line with a semicolon instead of a body.</p>,
  },
  {
    kind: 'Explain',
    q: 'How do you tell a prototype from a definition?',
    check: {
      type: 'points',
      points: [
        { label: 'A prototype ends with a semicolon and has no body', any: [/;|semi.?colon|no body|without (a )?body|no \{|no braces/i] },
        { label: 'A definition has the body in { }', any: [/body|\{|brace|code|statements/i] },
      ],
    },
    answer: <p>A <b>prototype</b> is just the first line ending with a <b>semicolon</b>, no body. A <b>definition</b> has the <b>body</b> in {'{ }'}, the code that runs.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['#include <stdio.h>', '', 'int sq(int x);', '', 'int main() {', '    printf("%d", sq(sq(3)));', '    return 0;', '}', '', 'int sq(int x) {', '    return x * x;', '}'],
    check: { type: 'exact', answers: ['81'] },
    answer: <p><code>81</code>. sq(3) is 9, then sq(9) is 81. The prototype lets main call sq before its body appears.</p>,
  },
  {
    kind: 'Find the bug',
    q: <>The compiler warns <i>"implicit declaration of function 'total'"</i>. total is written below main. What are two ways to fix it?</>,
    check: {
      type: 'points',
      points: [{ label: 'Add a prototype above main, or move the function above main', any: [/prototype|declar|above|before main|move|top/i] }],
    },
    answer: <p>Add a <b>prototype</b> like <code>int total(int a[], int n);</code> above main, or <b>move</b> the whole function above main.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'fp-rectangle',
    level: 'Easy',
    title: 'Area and perimeter',
    task: (
      <p>
        The prototypes and main are written. Finish the two bodies below main so the program prints <code>Area: 20</code> and <code>Perimeter: 18</code> for 4 and 5.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int area(int l, int w);', 'int perimeter(int l, int w);', '', 'int main() {', '    int l, w;', '    scanf("%d %d", &l, &w);', '    printf("Area: %d\\n", area(l, w));', '    printf("Perimeter: %d\\n", perimeter(l, w));', '    return 0;', '}', '', 'int area(int l, int w) {', '    return 0;', '}', '', 'int perimeter(int l, int w) {', '    return 0;', '}'],
    tests: [
      { input: '4 5', expect: 'Area: 20\nPerimeter: 18\n' },
      { input: '1 1', expect: 'Area: 1\nPerimeter: 4\n' },
      { input: '10 3', expect: 'Area: 30\nPerimeter: 26\n', hidden: true },
    ],
    hints: ['area: return l * w;', 'perimeter: return 2 * (l + w);'],
    solution: ['#include <stdio.h>', '', 'int area(int l, int w);', 'int perimeter(int l, int w);', '', 'int main() {', '    int l, w;', '    scanf("%d %d", &l, &w);', '    printf("Area: %d\\n", area(l, w));', '    printf("Perimeter: %d\\n", perimeter(l, w));', '    return 0;', '}', '', 'int area(int l, int w) {', '    return l * w;', '}', '', 'int perimeter(int l, int w) {', '    return 2 * (l + w);', '}'],
  },
  {
    id: 'fp-celsius',
    level: 'Easy',
    title: 'Celsius to Fahrenheit',
    task: (
      <p>
        Write the prototype of <code>float toF(float c)</code> above main and its body below main (F = C × 9 / 5 + 32). main reads c and prints <code>98.6</code> with 1 decimal.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// prototype here', '', 'int main() {', '    float c;', '    scanf("%f", &c);', '', '    return 0;', '}', '', '// definition here'],
    tests: [
      { input: '37', expect: '98.6\n' },
      { input: '0', expect: '32.0\n' },
      { input: '-40', expect: '-40.0\n', hidden: true },
    ],
    hints: ['Prototype: float toF(float c);', 'Body: return c * 9 / 5 + 32;   main: printf("%.1f\\n", toF(c));'],
    solution: ['#include <stdio.h>', '', 'float toF(float c);', '', 'int main() {', '    float c;', '    scanf("%f", &c);', '    printf("%.1f\\n", toF(c));', '    return 0;', '}', '', 'float toF(float c) {', '    return c * 9 / 5 + 32;', '}'],
  },
  {
    id: 'fp-min-max',
    level: 'Medium',
    title: 'Smallest and largest of three',
    task: (
      <p>
        Write two functions below main, with prototypes above: <code>smallest(a, b, c)</code> and <code>largest(a, b, c)</code>. Print <code>Min: 1 Max: 9</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', '// prototypes here', '', 'int main() {', '    int a, b, c;', '    scanf("%d %d %d", &a, &b, &c);', '', '    return 0;', '}', '', '// definitions here'],
    tests: [
      { input: '4 1 9', expect: 'Min: 1 Max: 9\n' },
      { input: '5 5 5', expect: 'Min: 5 Max: 5\n' },
      { input: '-3 0 -8', expect: 'Min: -8 Max: 0\n', hidden: true },
    ],
    hints: ['int smallest(int a, int b, int c); and int largest(int a, int b, int c); above main.', 'Inside: m = a; if (b < m) m = b; if (c < m) m = c; return m;'],
    solution: ['#include <stdio.h>', '', 'int smallest(int a, int b, int c);', 'int largest(int a, int b, int c);', '', 'int main() {', '    int a, b, c;', '    scanf("%d %d %d", &a, &b, &c);', '    printf("Min: %d Max: %d\\n", smallest(a, b, c), largest(a, b, c));', '    return 0;', '}', '', 'int smallest(int a, int b, int c) {', '    int m = a;', '    if (b < m) {', '        m = b;', '    }', '    if (c < m) {', '        m = c;', '    }', '    return m;', '}', '', 'int largest(int a, int b, int c) {', '    int m = a;', '    if (b > m) {', '        m = b;', '    }', '    if (c > m) {', '        m = c;', '    }', '    return m;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'prototypes and program structure', selfCheck, programs };
