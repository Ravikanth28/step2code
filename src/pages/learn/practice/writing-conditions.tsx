import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

/** The student writes only a condition about `name` (with or without "if ( )"); we print 1 when it is true. */
const condOn = (name: string) => (text: string) => {
  const c = text.trim().replace(/^if\s*/, '').replace(/[{;]\s*$/, '').trim();
  return ['#include <stdio.h>', 'int main() {', `    int ${name};`, `    scanf("%d", &${name});`, `    if (${c}) printf("1");`, '    else printf("0");', '    return 0;', '}'].join('\n');
};

// Practice for the lesson "Writing conditions": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Write a line',
    q: 'Write the condition: x is from 10 to 20 (both included).',
    check: {
      type: 'code',
      wrap: condOn('x'),
      tests: [
        { input: '10', expect: '1' },
        { input: '20', expect: '1' },
        { input: '15', expect: '1' },
        { input: '9', expect: '0' },
        { input: '21', expect: '0' },
      ],
    },
    answer: <p>Two checks joined with && (10 &lt;= x &lt;= 20 does not work in C):</p>,
    answerCode: ['x >= 10 && x <= 20'],
  },
  {
    kind: 'Write a line',
    q: 'Write the condition: n is divisible by both 3 and 5.',
    check: {
      type: 'code',
      wrap: condOn('n'),
      tests: [
        { input: '15', expect: '1' },
        { input: '30', expect: '1' },
        { input: '9', expect: '0' },
        { input: '10', expect: '0' },
        { input: '7', expect: '0' },
      ],
    },
    answer: <p>"Divisible" means the remainder is 0, and "both" means &&:</p>,
    answerCode: ['n % 3 == 0 && n % 5 == 0'],
  },
  {
    kind: 'Write a line',
    q: 'Write the condition: age is not 18.',
    check: { type: 'code', wrap: condOn('age'), tests: [{ input: '18', expect: '0' }, { input: '17', expect: '1' }, { input: '40', expect: '1' }] },
    answer: <p>"Not equal" is !=:</p>,
    answerCode: ['age != 18'],
  },
  {
    kind: 'Find the bug',
    q: 'This prints "Five" even when x is 3. Why?',
    code: ['if (x = 5) {', '    printf("Five");', '}'],
    check: {
      type: 'points',
      points: [
        { label: '= stores 5 in x (it does not compare)', any: [/assign|store|puts?|sets?|single|one =|only =|not compar|changes? x/i] },
        { label: 'It should be == to compare', any: [/==/] },
      ],
    },
    answer: <p><code>x = 5</code> <b>stores</b> 5 in x, and 5 is non-zero, so it is always true. To compare, use <b>==</b>: <code>if (x == 5)</code>.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['if (-1)', '    printf("A");', 'else', '    printf("B");'],
    check: { type: 'exact', answers: ['A'] },
    answer: <p><code>A</code>. Any non-zero number, even a negative one, counts as true. Only 0 is false.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'wcond-capital',
    level: 'Easy',
    title: 'Capital letter?',
    task: (
      <p>
        Read one character. If it is a capital letter (A to Z) print <code>Capital</code>, otherwise print <code>Not capital</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    char ch;', '    scanf(" %c", &ch);', '', '    return 0;', '}'],
    tests: [
      { input: 'G', expect: 'Capital\n' },
      { input: 'g', expect: 'Not capital\n' },
      { input: 'A', expect: 'Capital\n' },
      { input: '5', expect: 'Not capital\n', hidden: true },
      { input: 'Z', expect: 'Capital\n', hidden: true },
    ],
    hints: ["Characters can be compared like numbers: ch >= 'A' && ch <= 'Z'."],
    solution: ['#include <stdio.h>', '', 'int main() {', '    char ch;', '    scanf(" %c", &ch);', "    if (ch >= 'A' && ch <= 'Z') {", '        printf("Capital\\n");', '    } else {', '        printf("Not capital\\n");', '    }', '    return 0;', '}'],
  },
  {
    id: 'wcond-triangle',
    level: 'Medium',
    title: 'Can these sides make a triangle?',
    task: (
      <p>
        Read three side lengths. They make a triangle only if <b>each</b> pair of sides adds up to more than the third side. Print <code>Valid</code> or <code>Invalid</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int a, b, c;', '    scanf("%d %d %d", &a, &b, &c);', '', '    return 0;', '}'],
    tests: [
      { input: '3 4 5', expect: 'Valid\n' },
      { input: '1 2 3', expect: 'Invalid\n' },
      { input: '10 3 4', expect: 'Invalid\n', hidden: true },
      { input: '7 7 7', expect: 'Valid\n', hidden: true },
    ],
    hints: ['Three checks: a + b > c, a + c > b, b + c > a.', 'All three must be true, so join them with &&.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int a, b, c;', '    scanf("%d %d %d", &a, &b, &c);', '    if (a + b > c && a + c > b && b + c > a) {', '        printf("Valid\\n");', '    } else {', '        printf("Invalid\\n");', '    }', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'conditions', selfCheck, programs };
