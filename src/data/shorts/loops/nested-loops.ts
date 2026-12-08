import type { Short } from '../types';

const short: Short = {
  slug: 'nested-loops',
  title: 'Nested loops',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'How many {stars} print?',
      code: ['for (i = 1; i <= 3; i++)', '  for (j = 1; j <= 4; j++)', '    printf("*");'],
      options: ['7', '12', '4'],
      answer: 1,
      say: 'A loop inside a loop. How many stars print?',
      cap: [[4.6, '3 rows × 4 stars']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Exam hall, {row by row}',
      pic: 'school',
      pic2: 'file',
      cards: [
        ['Each row of benches', 'outer loop i'],
        ['Each bench in the row', 'inner loop j'],
        ['A paper on the bench', 'loop body'],
      ],
      say: 'One row at a time, a paper goes on every bench in that row.',
      cap: [[6.8, 'Rows outside, benches inside']],
    },
    {
      kind: 'memory',
      d: 10,
      head: '{3 × 4} = 12 stars',
      rows: [
        { label: 'i = 1', cells: 4, note: 'j = 1 to 4', vals: ['*', '*', '*', '*'] },
        { label: 'i = 2', cells: 4, note: 'j = 1 to 4', vals: ['*', '*', '*', '*'] },
        { label: 'i = 3', cells: 4, note: 'j = 1 to 4', vals: ['*', '*', '*', '*'] },
      ],
      foot: 'outer rounds × inner rounds',
      say: 'Each round of i runs the whole inner loop, 4 stars. 3 rounds, 12 stars.',
      cap: [[8.4, 'Total = outer × inner']],
    },
    {
      kind: 'watch',
      d: 12,
      head: 'The inner loop {restarts}',
      code: ['for (int i = 1; i <= 2; i++) {', '  for (int j = 1; j <= 3; j++)', '    printf("%d%d ", i, j);', '  printf("\\n");', '}'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'i', t: 'int', v: '1' }] },
        { at: 1.7, ln: 3, vars: [{ n: 'i', t: 'int', v: '1' }, { n: 'j', t: 'int', v: '1', s: 'hot' }], out: '11 ' },
        { at: 2.6, ln: 3, vars: [{ n: 'i', t: 'int', v: '1' }, { n: 'j', t: 'int', v: '2', s: 'hot' }], out: '11 12 ' },
        { at: 3.4, ln: 3, vars: [{ n: 'i', t: 'int', v: '1' }, { n: 'j', t: 'int', v: '3', s: 'hot' }], out: '11 12 13 ' },
        { at: 4.6, ln: 4, vars: [{ n: 'i', t: 'int', v: '1' }], out: '11 12 13 \n' },
        { at: 6.6, ln: 1, vars: [{ n: 'i', t: 'int', v: '2', s: 'hot' }] },
        { at: 8.2, ln: 3, vars: [{ n: 'i', t: 'int', v: '2' }, { n: 'j', t: 'int', v: '1', s: 'hot' }], out: '11 12 13 \n21 ' },
        { at: 9.0, ln: 3, vars: [{ n: 'i', t: 'int', v: '2' }, { n: 'j', t: 'int', v: '2', s: 'hot' }], out: '11 12 13 \n21 22 ' },
        { at: 9.8, ln: 3, vars: [{ n: 'i', t: 'int', v: '2' }, { n: 'j', t: 'int', v: '3', s: 'hot' }], out: '11 12 13 \n21 22 23 ' },
        { at: 10.6, ln: 4, vars: [{ n: 'i', t: 'int', v: '2' }], out: '11 12 13 \n21 22 23 \n' },
      ],
      say: 'i is 1, and j runs 1, 2, 3. New line. Then i is 2, and j starts again from 1.',
      cap: [[11.2, 'j restarts for every i']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'break leaves the {inner} loop',
      code: ['for (int i = 1; i <= 3; i++) {', '  for (int j = 1; j <= 3; j++) {', '    if (j == 2) break;', '    printf("%d%d ", i, j);', '  }', '}'],
      steps: [
        { at: 0.3, ln: 4, vars: [{ n: 'i', t: 'int', v: '1' }, { n: 'j', t: 'int', v: '1' }], out: '11 ' },
        { at: 1.2, ln: 3, vars: [{ n: 'i', t: 'int', v: '1' }, { n: 'j', t: 'int', v: '2', s: 'hot' }], check: ['2 == 2', true] },
        { at: 3.6, ln: 1, vars: [{ n: 'i', t: 'int', v: '2', s: 'hot' }], check: null },
        { at: 4.4, ln: 4, vars: [{ n: 'i', t: 'int', v: '2' }, { n: 'j', t: 'int', v: '1' }], out: '11 21 ' },
        { at: 5.2, ln: 3, vars: [{ n: 'i', t: 'int', v: '2' }, { n: 'j', t: 'int', v: '2', s: 'hot' }], check: ['2 == 2', true] },
        { at: 6.0, ln: 1, vars: [{ n: 'i', t: 'int', v: '3', s: 'hot' }], check: null },
        { at: 7.0, ln: 4, vars: [{ n: 'i', t: 'int', v: '3' }, { n: 'j', t: 'int', v: '1' }], out: '11 21 31 ' },
      ],
      say: 'break leaves only the inner loop. The outer loop goes on, giving 11, 21, 31.',
      cap: [[8.2, 'The outer loop keeps going']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {nested loops}',
      lines: [
        ['outer `i`', 'rows'],
        ['inner `j`', 'columns, restarts each row'],
        ['`printf("\\n")`', 'after the inner loop'],
        ['total', 'outer × inner'],
      ],
      say: 'Outer is rows, inner is columns, and a new line ends each row.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['for (i = 1; i <= 3; i++) {', '  for (i = 1; i <= 4; i++)', '    printf("*");', '  printf("\\n");', '}'],
      bad: 2,
      options: ['  for (j = 1; j <= 4; j++)', '  for (i = 0; i < 4; i++)'],
      answer: 0,
      why: 'Both loops use i, so the inner loop leaves i at 5 and the outer loop stops after one row. Use j inside.',
      say: 'Bug hunt! We wanted 3 rows, but got 1. Find the wrong line.',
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
    // a times table: 4 rows, 5 columns
    for (int i = 1; i <= 4; i++) {
        for (int j = 1; j <= 5; j++) {
            printf("%4d", i * j);
        }
        printf("\\n");
    }
    return 0;
}`,
  },
  more: [
    {
      code: ['for (int i = 1; i <= 3; i++) {', '  for (int j = 1; j <= i; j++)', '    printf("*");', '  printf("\\n");', '}'],
      bad: 2,
      options: ['  for (int j = 1; j <= 5; j++)', '  for (int j = i; j <= 5; j++)'],
      answer: 0,
      why: 'We want a 3 by 5 box of stars. j <= i changes with the row; a box needs the same inner limit every row.',
    },
    {
      code: ['int c = 0;', 'for (int i = 1; i <= 4; i++)', '  for (int j = 1; j <= 5; j++)', '    c = 1;', 'printf("%d", c);'],
      bad: 4,
      options: ['    c++;', '    c = j;'],
      answer: 0,
      why: 'We want to count every inner round. c = 1 just stores 1 again; c++ adds one each time: 4 × 5 = 20.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int c = 0;',
      '    for (int i = 1; i <= 2; i++) {',
      '        for (int j = 1; j <= 3; j++) {',
      '            c = c + i;',
      '        }',
      '    }',
      '    printf("%d\\n", c);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'j', 'c'],
    task: 'Fill i, j, c and T/F at every inner check.',
  },
};
export default short;
