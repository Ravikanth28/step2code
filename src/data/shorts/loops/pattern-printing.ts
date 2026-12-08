import type { Short } from '../types';

const short: Short = {
  slug: 'pattern-printing',
  title: 'Pattern printing',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Which {inner limit} draws a triangle?',
      code: ['for (i = 1; i <= 3; i++) {', '  for (j = 1; j <= ??; j++)', '    printf("* ");', '  printf("\\n");', '}'],
      options: ['3', 'i', '3 - i'],
      answer: 1,
      say: 'Row 1 gets one star, row 3 gets three. What goes here?',
      cap: [[4.6, 'Row i has i stars']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Diyas in a {triangle}',
      pic: 'flame',
      cards: [
        ['Row number', 'i (outer loop)'],
        ['Diyas in row i', 'i (inner limit)'],
        ['Start the next row', 'printf("\\n")'],
      ],
      say: 'Diyas in rows, 1, then 2, then 3. Row i gets i diyas.',
      cap: [[6.6, 'Row i → i diyas']],
    },
    {
      kind: 'memory',
      d: 9,
      head: 'Make a {row → count} table',
      rows: [
        { label: 'row 1', cells: 1, note: '1 star', vals: ['*'] },
        { label: 'row 2', cells: 2, note: '2 stars', vals: ['*', '*'] },
        { label: 'row 3', cells: 3, note: '3 stars', vals: ['*', '*', '*'] },
        { label: 'row 4', cells: 4, note: '4 stars', vals: ['*', '*', '*', '*'] },
      ],
      foot: 'count = row number, so j <= i',
      say: 'Write each row with its star count. The count always equals the row number, i.',
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Row i gets {i stars}',
      code: ['for (int i = 1; i <= 3; i++) {', '  for (int j = 1; j <= i; j++)', '    printf("* ");', '  printf("\\n");', '}'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'i', t: 'int', v: '1' }] },
        { at: 1.2, ln: 3, vars: [{ n: 'i', t: 'int', v: '1' }, { n: 'j', t: 'int', v: '1', s: 'hot' }], out: '* ' },
        { at: 2.2, ln: 4, vars: [{ n: 'i', t: 'int', v: '1' }], out: '* \n' },
        { at: 2.9, ln: 3, vars: [{ n: 'i', t: 'int', v: '2' }, { n: 'j', t: 'int', v: '1', s: 'hot' }], out: '* \n* ' },
        { at: 3.6, ln: 3, vars: [{ n: 'i', t: 'int', v: '2' }, { n: 'j', t: 'int', v: '2', s: 'hot' }], out: '* \n* * ' },
        { at: 4.3, ln: 4, vars: [{ n: 'i', t: 'int', v: '2' }], out: '* \n* * \n' },
        { at: 4.9, ln: 3, vars: [{ n: 'i', t: 'int', v: '3' }, { n: 'j', t: 'int', v: '1', s: 'hot' }], out: '* \n* * \n* ' },
        { at: 5.5, ln: 3, vars: [{ n: 'i', t: 'int', v: '3' }, { n: 'j', t: 'int', v: '2', s: 'hot' }], out: '* \n* * \n* * ' },
        { at: 6.1, ln: 3, vars: [{ n: 'i', t: 'int', v: '3' }, { n: 'j', t: 'int', v: '3', s: 'hot' }], out: '* \n* * \n* * * ' },
        { at: 8.4, ln: 4, vars: [{ n: 'i', t: 'int', v: '3' }], out: '* \n* * \n* * * \n' },
      ],
      say: 'Row 1, j runs once. Row 2, twice. Row 3, three times. The new line after the inner loop starts the next row.',
      cap: [[11.6, 'Inner limit: j <= i']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Flip it: {count down}',
      code: ['for (int i = 3; i >= 1; i--) {', '  for (int j = 1; j <= i; j++)', '    printf("* ");', '  printf("\\n");', '}'],
      steps: [
        { at: 0.3, ln: 1, mark: { ln: 1, s: 'good' }, vars: [{ n: 'i', t: 'int', v: '3' }] },
        { at: 2.6, ln: 4, vars: [{ n: 'i', t: 'int', v: '3' }], out: '* * * \n' },
        { at: 3.8, ln: 4, vars: [{ n: 'i', t: 'int', v: '2', s: 'hot' }], out: '* * * \n* * \n' },
        { at: 5.0, ln: 4, vars: [{ n: 'i', t: 'int', v: '1', s: 'hot' }], out: '* * * \n* * \n* \n' },
      ],
      say: 'Flip it. Start i at 3 and count down, and the rows get shorter.',
      cap: [[6.6, 'i counts down: 3, 2, 1']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'The {3 questions}',
      lines: [
        ['How many rows?', 'outer loop'],
        ['How many in row i?', 'inner limit'],
        ['What to print?', '`*`, `j` or `i`'],
        ['End of each row', '`printf("\\n")`'],
      ],
      say: 'Rows, items in row i, what to print. Then a new line.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['for (int i = 1; i <= 3; i++) {', '  for (int j = 1; j <= i; j++)', '    printf("* ");', '  printf(" ");', '}'],
      bad: 4,
      options: ['  printf("\\n");', '  printf("*\\n");'],
      answer: 0,
      why: 'Each row must end with a new line. Without \\n, every star lands on the same line.',
      say: 'Bug hunt! All the stars land on one line. Find the bug.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int main() {
    int n = 5;   // change n and run again
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("* ");
        }
        printf("\\n");
    }
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d ", j);
        }
        printf("\\n");
    }
    return 0;
}`,
  },
  more: [
    {
      code: ['for (int i = 1; i <= 3; i++) {', '  for (int j = 1; j <= 3; j++)', '    printf("* ");', '  printf("\\n");', '}'],
      bad: 2,
      options: ['  for (int j = 1; j <= i; j++)', '  for (int j = i; j <= i; j++)'],
      answer: 0,
      why: 'We wanted a triangle but got a square. A fixed limit gives the same count every row; j <= i grows with the row.',
    },
    {
      code: ['for (int i = 1; i <= 3; i++) {', '  for (int j = 1; j <= i; j++)', '    printf("%d ", i);', '  printf("\\n");', '}'],
      bad: 3,
      options: ['    printf("%d ", j);', '    printf("%d ", i + j);'],
      answer: 0,
      why: 'We want 1 / 1 2 / 1 2 3. i is the row number, the same for the whole row; j counts 1, 2, 3 across it.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    for (int i = 1; i <= 2; i++) {',
      '        for (int j = 1; j <= i + 1; j++) {',
      '            printf("%d", j);',
      '        }',
      '        printf("\\n");',
      '    }',
      '    return 0;',
      '}',
    ],
    loopLine: 4,
    watch: ['i', 'j'],
    task: 'Fill i, j and T/F at every inner check.',
  },
};
export default short;
