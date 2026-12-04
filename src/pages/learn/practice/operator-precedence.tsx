import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Operator precedence": written self-check questions and programs.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['printf("%d", 2 + 3 * 4);'],
    check: { type: 'exact', answers: ['14'] },
    answer: <p><code>14</code>. * comes before +, so 3 × 4 = 12 first, then 2 + 12.</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['printf("%d", 20 / 4 * 2);'],
    check: { type: 'exact', answers: ['10'] },
    answer: <p><code>10</code>. / and * are on the same level, so C goes left to right: 20 / 4 = 5, then 5 × 2 = 10 (not 20 / 8).</p>,
  },
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['printf("%d", 10 - 4 - 3);'],
    check: { type: 'exact', answers: ['3'] },
    answer: <p><code>3</code>. Left to right: 10 − 4 = 6, then 6 − 3 = 3.</p>,
  },
  {
    kind: 'Find the bug',
    q: 'This should store the average of a and b, but for 4 and 8 it gives 8. Write the correct line.',
    code: ['avg = a + b / 2;'],
    check: {
      type: 'code',
      wrap: (line) => ['#include <stdio.h>', 'int main() {', '    int a, b, avg;', '    scanf("%d %d", &a, &b);', `    ${line.trim()}`, '    printf("%d", avg);', '    return 0;', '}'].join('\n'),
      tests: [
        { input: '4 8', expect: '6' },
        { input: '10 20', expect: '15' },
      ],
    },
    answer: <p>/ runs before +, so only b was halved. Brackets make the adding happen first:</p>,
    answerCode: ['avg = (a + b) / 2;'],
  },
  {
    kind: 'Trace',
    q: 'What does this print? (&& is done before ||)',
    code: ['printf("%d", 5 > 3 && 2 > 4 || 1);'],
    check: { type: 'exact', answers: ['1'] },
    answer: <p><code>1</code>. Comparisons first: 1 && 0 || 1. Then && : 0 || 1. Then || : 1.</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'pr-fahrenheit',
    level: 'Easy',
    title: 'Fahrenheit to Celsius',
    task: (
      <p>
        Read a temperature in Fahrenheit. Print it in Celsius with 2 decimals: C = (F − 32) × 5 ÷ 9. For 212 print <code>Celsius: 100.00</code>.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    double f;', '    scanf("%lf", &f);', '', '    return 0;', '}'],
    tests: [
      { input: '212', expect: 'Celsius: 100.00\n' },
      { input: '32', expect: 'Celsius: 0.00\n' },
      { input: '98.6', expect: 'Celsius: 37.00\n', hidden: true },
    ],
    hints: ['Without brackets, 32 * 5 / 9 would happen before the minus. Put (f - 32) in brackets.', 'double c = (f - 32) * 5 / 9;'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    double f;', '    scanf("%lf", &f);', '    double c = (f - 32) * 5 / 9;', '    printf("Celsius: %.2lf\\n", c);', '    return 0;', '}'],
  },
  {
    id: 'pr-simple-interest',
    level: 'Medium',
    title: 'Simple interest and total',
    task: (
      <p>
        Read the principal P, the rate R (% per year) and the years T. Print <code>Interest = </code> (P × R × T ÷ 100) and <code>Total = </code> (P + interest), both with 2 decimals.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'int main() {', '    double p, r, t;', '    scanf("%lf %lf %lf", &p, &r, &t);', '', '    return 0;', '}'],
    tests: [
      { input: '1000 5 3', expect: 'Interest = 150.00\nTotal = 1150.00\n' },
      { input: '2500 8 2', expect: 'Interest = 400.00\nTotal = 2900.00\n' },
      { input: '500 7.5 1', expect: 'Interest = 37.50\nTotal = 537.50\n', hidden: true },
    ],
    hints: ['double si = p * r * t / 100;', 'printf("Total = %.2lf\\n", p + si);'],
    solution: ['#include <stdio.h>', '', 'int main() {', '    double p, r, t;', '    scanf("%lf %lf %lf", &p, &r, &t);', '    double si = p * r * t / 100;', '    printf("Interest = %.2lf\\n", si);', '    printf("Total = %.2lf\\n", p + si);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'precedence', selfCheck, programs };
