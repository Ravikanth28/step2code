import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

/** The student's printf goes after reading n. */
const withN = (line: string) => ['#include <stdio.h>', 'int main() {', '    int n;', '    scanf("%d", &n);', `    ${line.trim()}`, '    return 0;', '}'].join('\n');

// Practice for the lesson "Arithmetic operators": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['printf("%d %d", 17 / 5, 17 % 5);'],
    check: { type: 'exact', answers: ['3 2'] },
    answer: <p><code>3 2</code>. 17 / 5 between two ints keeps only the whole part (3). 17 % 5 is the remainder (2).</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int a = 7, b = 2;', 'float r = a / b;', 'printf("%.1f", r);'],
    check: { type: 'exact', answers: ['3.0'] },
    answer: <p><code>3.0</code>, not 3.5! a / b are both ints, so C does whole-number division first (3). Only then is 3 stored in the float.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This always prints 0.00 for 45 out of 60. Why, and how do you fix it?',
    code: ['int got = 45, total = 60;', 'float p = got / total * 100;', 'printf("%.2f", p);'],
    check: {
      type: 'points',
      points: [
        { label: 'got / total is integer division, which gives 0', any: [/(int|integer|whole)[\s\S]{0,50}(divi|\/|0)/i, /divi[\s\S]{0,50}(int|whole|decimal|cut|zero|\b0\b)/i] },
        { label: 'Fix: use 100.0 first, or a (float) cast', any: [/100\.0|\(float\)|\(double\)|cast|\.0\b|float/i] },
      ],
    },
    answer: (
      <p>
        <code>got / total</code> is <b>int ÷ int</b>, so 45 / 60 gives <b>0</b>, and 0 × 100 is 0. Fix: make one side a decimal first, e.g. <code>got * 100.0 / total</code> or <code>(float)got / total * 100</code>.
      </p>
    ),
  },
  {
    kind: 'Write a line',
    q: 'n is an int that is already read. Write one printf that prints the LAST digit of n.',
    check: { type: 'code', wrap: withN, numbers: true, tests: [{ input: '472', expect: '2' }, { input: '9', expect: '9' }, { input: '1305', expect: '5' }] },
    answer: <p>The remainder after dividing by 10 is always the last digit:</p>,
    answerCode: ['printf("%d\\n", n % 10);'],
  },
  {
    kind: 'Write a line',
    q: 'n is an int that is already read. Write one printf that prints 1 if n is even and 0 if it is odd (no if needed).',
    check: { type: 'code', wrap: withN, numbers: true, tests: [{ input: '4', expect: '1' }, { input: '7', expect: '0' }, { input: '0', expect: '1' }] },
    answer: <p>An even number leaves remainder 0 when divided by 2, and the == comparison gives 1 or 0:</p>,
    answerCode: ['printf("%d\\n", n % 2 == 0);'],
  },
];

const programs: TopicProgram[] = [
  {
    id: 'ar-share-sweets',
    level: 'Easy',
    title: 'Share the sweets',
    task: (
      <p>
        Read the number of sweets and the number of children. Each child gets the same number. Print <code>Each gets 4, 2 left</code> (for 14 sweets and 3 children).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int sweets, kids;', '    scanf("%d %d", &sweets, &kids);', '', '    // use / and %', '', '    return 0;', '}'],
    tests: [
      { input: '14 3', expect: 'Each gets 4, 2 left\n' },
      { input: '20 5', expect: 'Each gets 4, 0 left\n' },
      { input: '7 10', expect: 'Each gets 0, 7 left\n', hidden: true },
    ],
    hints: ['sweets / kids is how many each child gets.', 'sweets % kids is how many are left over.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int sweets, kids;', '    scanf("%d %d", &sweets, &kids);', '    printf("Each gets %d, %d left\\n", sweets / kids, sweets % kids);', '    return 0;', '}'],
  },
  {
    id: 'ar-minutes-to-hours',
    level: 'Easy',
    title: 'Minutes to hours',
    task: (
      <p>
        Read a number of minutes. Print it as hours and minutes, like <code>2 hours 5 minutes</code> for 125.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int mins;', '    scanf("%d", &mins);', '', '    return 0;', '}'],
    tests: [
      { input: '125', expect: '2 hours 5 minutes\n' },
      { input: '60', expect: '1 hours 0 minutes\n' },
      { input: '45', expect: '0 hours 45 minutes\n', hidden: true },
    ],
    hints: ['One hour is 60 minutes: hours = mins / 60.', 'The minutes left over are mins % 60.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int mins;', '    scanf("%d", &mins);', '    printf("%d hours %d minutes\\n", mins / 60, mins % 60);', '    return 0;', '}'],
  },
  {
    id: 'ar-digit-sum',
    level: 'Medium',
    title: 'Sum of 3 digits',
    task: (
      <p>
        Read a 3-digit number like 472. Print the sum of its digits: <code>Digit sum = 13</code> (4 + 7 + 2).
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '', '    // hundreds, tens and ones digits', '', '    return 0;', '}'],
    tests: [
      { input: '472', expect: 'Digit sum = 13\n' },
      { input: '100', expect: 'Digit sum = 1\n' },
      { input: '999', expect: 'Digit sum = 27\n', hidden: true },
    ],
    hints: ['Ones digit: n % 10.  Tens digit: n / 10 % 10.  Hundreds digit: n / 100.', 'Add the three and print the total.'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    int n;', '    scanf("%d", &n);', '    int sum = n / 100 + n / 10 % 10 + n % 10;', '    printf("Digit sum = %d\\n", sum);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'arithmetic', selfCheck, programs };
