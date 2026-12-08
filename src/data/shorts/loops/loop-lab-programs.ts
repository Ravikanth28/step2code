import type { Short } from '../types';

const short: Short = {
  slug: 'loop-lab-programs',
  title: 'Top 3 loop lab programs',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: '`n % 10` with n = {352} gives?',
      options: ['35', '2', '3'],
      answer: 1,
      say: 'n percent 10, with n as 352. What do you get?',
      cap: [[4.6, 'The last digit, 2']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Top 3 for your {lab exam}',
      pic: 'notebook-pen',
      cards: [
        ['Sum of digits', 'while + n % 10'],
        ['Reverse a number', 'rev * 10 + digit'],
        ['Factorial', 'for + fact * i'],
      ],
      say: 'Three programs show up in every lab exam: sum of digits, reverse, and factorial.',
    },
    {
      kind: 'memory',
      d: 9,
      head: 'The {digit machine}',
      rows: [
        { label: 'n = 352', cells: 3, note: 'take 2', vals: ['3', '5', '2'] },
        { label: 'n = 35', cells: 2, note: 'take 5', vals: ['3', '5'] },
        { label: 'n = 3', cells: 1, note: 'take 3', vals: ['3'] },
        { label: 'n = 0', cells: 0, note: 'stop' },
      ],
      foot: '% 10 takes the last digit, / 10 drops it',
      say: 'Percent 10 takes the last digit, and divide by 10 drops it, until n is 0.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Program 1: {sum of digits}',
      code: ['int n = 352, sum = 0;', 'while (n > 0) {', '  sum = sum + n % 10;', '  n = n / 10;', '}', 'printf("%d", sum);'],
      steps: [
        { at: 0.2, ln: 3, vars: [{ n: 'n', t: 'int', v: '352' }, { n: 'sum', t: 'int', v: '2', s: 'hot' }] },
        { at: 1.2, ln: 4, vars: [{ n: 'n', t: 'int', v: '35', s: 'hot' }, { n: 'sum', t: 'int', v: '2' }] },
        { at: 2.8, ln: 3, vars: [{ n: 'n', t: 'int', v: '35' }, { n: 'sum', t: 'int', v: '7', s: 'hot' }] },
        { at: 3.8, ln: 4, vars: [{ n: 'n', t: 'int', v: '3', s: 'hot' }, { n: 'sum', t: 'int', v: '7' }] },
        { at: 5.5, ln: 3, vars: [{ n: 'n', t: 'int', v: '3' }, { n: 'sum', t: 'int', v: '10', s: 'hot' }] },
        { at: 6.6, ln: 4, vars: [{ n: 'n', t: 'int', v: '0', s: 'hot' }, { n: 'sum', t: 'int', v: '10' }] },
        { at: 8.2, ln: 2, check: ['0 > 0', false] },
        { at: 10.0, ln: 6, check: null, vars: [{ n: 'n', t: 'int', v: '0' }, { n: 'sum', t: 'int', v: '10', s: 'good' }], out: '10' },
      ],
      say: 'Add 2, n becomes 35. Add 5, n becomes 3. Add 3, n becomes 0, and the loop stops. Sum is 10.',
      cap: [[11.4, '3 + 5 + 2 = 10']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Program 2: {reverse}',
      code: ['int n = 352, rev = 0;', 'while (n > 0) {', '  rev = rev * 10 + n % 10;', '  n = n / 10;', '}', 'printf("%d", rev);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'n', t: 'int', v: '352' }, { n: 'rev', t: 'int', v: '0' }] },
        { at: 1.6, ln: 3, vars: [{ n: 'n', t: 'int', v: '352' }, { n: 'rev', t: 'int', v: '2', s: 'hot' }] },
        { at: 2.2, ln: 4, vars: [{ n: 'n', t: 'int', v: '35', s: 'hot' }, { n: 'rev', t: 'int', v: '2' }] },
        { at: 2.8, ln: 3, vars: [{ n: 'n', t: 'int', v: '35' }, { n: 'rev', t: 'int', v: '25', s: 'hot' }] },
        { at: 3.4, ln: 4, vars: [{ n: 'n', t: 'int', v: '3', s: 'hot' }, { n: 'rev', t: 'int', v: '25' }] },
        { at: 4.0, ln: 3, vars: [{ n: 'n', t: 'int', v: '3' }, { n: 'rev', t: 'int', v: '253', s: 'hot' }] },
        { at: 4.6, ln: 4, vars: [{ n: 'n', t: 'int', v: '0', s: 'hot' }, { n: 'rev', t: 'int', v: '253' }] },
        { at: 5.4, ln: 6, vars: [{ n: 'n', t: 'int', v: '0' }, { n: 'rev', t: 'int', v: '253', s: 'good' }], out: '253' },
      ],
      say: 'Same machine. rev times 10 plus the digit builds 253.',
      cap: [[6.6, 'Reverse of 352 is 253']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Your {lab 3}',
      lines: [
        ['sum of digits', '`sum += n % 10`'],
        ['reverse', '`rev = rev * 10 + n % 10`'],
        ['both, every round', '`n = n / 10`'],
        ['factorial', '`fact = fact * i`, start at 1'],
      ],
      say: 'Digit loops use percent and divide by 10, and factorial starts at 1.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int n = 4, fact = 0;', 'for (int i = 1; i <= n; i++)', '  fact = fact * i;', 'printf("%d", fact);'],
      bad: 1,
      options: ['int n = 4, fact = 1;', 'int n = 4, fact = 10;'],
      answer: 0,
      why: '0 times anything is 0. A product must start at 1, so fact = 1 gives 4! = 24.',
      say: 'Bug hunt! Factorial of 4 prints 0. Find the wrong line.',
    },
    {
      kind: 'finish',
      d: 8,
      say: 'Super! Now code all three yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int main() {
    int n = 1234, t, sum = 0, rev = 0, fact = 1;
    t = n;   // keep n safe, the loop eats t
    while (t > 0) {
        sum = sum + t % 10;
        rev = rev * 10 + t % 10;
        t = t / 10;
    }
    printf("Sum of digits of %d = %d\\n", n, sum);
    printf("Reverse of %d = %d\\n", n, rev);
    for (int i = 1; i <= 5; i++) {
        fact = fact * i;
    }
    printf("5! = %d\\n", fact);
    return 0;
}`,
  },
  more: [
    {
      code: ['int n = 352, sum = 0;', 'while (n > 0) {', '  sum = sum + n / 10;', '  n = n / 10;', '}'],
      bad: 3,
      options: ['  sum = sum + n % 10;', '  sum = sum * n % 10;'],
      answer: 0,
      why: 'n % 10 is the last digit. n / 10 is the number without it, so it must not be added.',
    },
    {
      code: ['int n = 352, rev = 0;', 'while (n < 0) {', '  rev = rev * 10 + n % 10;', '  n = n / 10;', '}', 'printf("%d", rev);'],
      bad: 2,
      options: ['while (n > 0) {', 'while (n == 0) {'],
      answer: 0,
      why: 'n starts positive, so n < 0 is false at once and the loop never runs. Keep going while n > 0.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int n = 503, rev = 0;',
      '    while (n > 0) {',
      '        rev = rev * 10 + n % 10;',
      '        n = n / 10;',
      '    }',
      '    printf("%d\\n", rev);',
      '    return 0;',
      '}',
    ],
    loopLine: 4,
    watch: ['n', 'rev'],
    task: 'Fill n, rev and T/F at every check.',
  },
};
export default short;
