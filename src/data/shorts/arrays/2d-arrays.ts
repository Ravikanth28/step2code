import type { Short } from '../types';

const M = [
  ['1', '2', '3'],
  ['4', '5', '6'],
];
const ROW0: [number, number][] = [
  [0, 0],
  [0, 1],
  [0, 2],
];
const ROW1: [number, number][] = [
  [1, 0],
  [1, 1],
  [1, 2],
];

const short: Short = {
  slug: '2d-arrays',
  title: '2D arrays',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What is `m[1][2]`?',
      code: ['int m[2][3] = {{1, 2, 3}, {4, 5, 6}};'],
      options: ['2', '6', '5'],
      answer: 1,
      say: 'Two rows, three columns. Which value sits at row 1, column 2?',
      cap: [[4.6, 'Rows count from 0']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Two numbers {find one box}',
      pic: 'calendar',
      cards: [
        ['Week of the month', 'row i'],
        ['Day of the week', 'column j'],
        ['One date', 'cal[i][j]'],
        ['First week, first day', 'cal[0][0]'],
      ],
      say: 'On a calendar page, each date sits in a week row and a day column.',
    },
    {
      kind: 'memory',
      d: 9,
      head: '2 rows × 3 columns = {6 boxes}',
      rows: [
        { label: 'row 0', cells: 3, note: 'm[0][0] to m[0][2]', vals: ['1', '2', '3'] },
        { label: 'row 1', cells: 3, note: 'm[1][0] to m[1][2]', vals: ['4', '5', '6'] },
      ],
      foot: 'In RAM, row 1 comes right after row 0',
      say: 'm has 2 rows of 3, so 6 boxes. Each inner pair of braces fills one row.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'i picks the row, {j walks it}',
      code: ['int m[2][3] = {{1, 2, 3}, {4, 5, 6}};', 'for (int i = 0; i < 2; i++) {', '  for (int j = 0; j < 3; j++)', '    printf("%d ", m[i][j]);', '  printf("\\n");', '}'],
      steps: [
        { at: 0.3, ln: 1, grid: { name: 'm', v: M } },
        { at: 0.5, ln: 2, vars: [{ n: 'i', t: 'int', v: '0' }] },
        { at: 1.3, ln: 3, vars: [{ n: 'i', t: 'int', v: '0' }, { n: 'j', t: 'int', v: '0' }] },
        { at: 4.3, ln: 4, grid: { name: 'm', v: M, hl: [[0, 0]] }, out: '1' },
        { at: 4.7, vars: [{ n: 'i', t: 'int', v: '0' }, { n: 'j', t: 'int', v: '1' }], grid: { name: 'm', v: M, hl: [[0, 1]], ok: [[0, 0]] }, out: '1 2' },
        { at: 5.1, vars: [{ n: 'i', t: 'int', v: '0' }, { n: 'j', t: 'int', v: '2' }], grid: { name: 'm', v: M, hl: [[0, 2]], ok: [[0, 0], [0, 1]] }, out: '1 2 3' },
        { at: 5.6, ln: 5, grid: { name: 'm', v: M, ok: ROW0 }, out: '1 2 3\n' },
        { at: 7.8, ln: 2, vars: [{ n: 'i', t: 'int', v: '1', s: 'hot' }] },
        { at: 8.6, ln: 4, vars: [{ n: 'i', t: 'int', v: '1' }, { n: 'j', t: 'int', v: '0' }], grid: { name: 'm', v: M, hl: [[1, 0]], ok: ROW0 }, out: '1 2 3\n4' },
        { at: 9.0, vars: [{ n: 'i', t: 'int', v: '1' }, { n: 'j', t: 'int', v: '1' }], grid: { name: 'm', v: M, hl: [[1, 1]], ok: [...ROW0, [1, 0]] }, out: '1 2 3\n4 5' },
        { at: 9.4, vars: [{ n: 'i', t: 'int', v: '1' }, { n: 'j', t: 'int', v: '2' }], grid: { name: 'm', v: M, hl: [[1, 2]], ok: [...ROW0, [1, 0], [1, 1]] }, out: '1 2 3\n4 5 6' },
        { at: 10.2, ln: 5, grid: { name: 'm', v: M, ok: [...ROW0, ...ROW1] } },
      ],
      say: 'i picks the row, j walks across it. Row 0 prints 1 2 3, backslash n ends the line. Row 1 prints 4 5 6.',
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Fix the row, {walk the columns}',
      code: ['int m[2][3] = {{1, 2, 3}, {4, 5, 6}};', 'int s = 0;', 'for (int j = 0; j < 3; j++)', '  s += m[1][j];', 'printf("%d", s);'],
      steps: [
        { at: 0.3, ln: 1, grid: { name: 'm', v: M } },
        { at: 0.9, ln: 2, vars: [{ n: 's', t: 'int', v: '0' }] },
        { at: 1.0, ln: 3, grid: { name: 'm', v: M, ok: ROW1 } },
        { at: 3.2, ln: 4, grid: { name: 'm', v: M, hl: [[1, 0]], ok: ROW1 }, vars: [{ n: 's', t: 'int', v: '4', s: 'hot' }] },
        { at: 3.9, grid: { name: 'm', v: M, hl: [[1, 1]], ok: ROW1 }, vars: [{ n: 's', t: 'int', v: '9', s: 'hot' }] },
        { at: 4.6, grid: { name: 'm', v: M, hl: [[1, 2]], ok: ROW1 }, vars: [{ n: 's', t: 'int', v: '15', s: 'hot' }] },
        { at: 5.5, ln: 5, out: '15' },
      ],
      say: 'Fix the row at 1 and let j walk. 4 plus 5 plus 6 makes 15.',
    },
    {
      kind: 'rule',
      d: 8,
      head: 'Remember {this}',
      lines: [
        ['`int m[2][3];`', '2 rows, 3 columns'],
        ['`m[i][j]`', 'row i, column j'],
        ['`printf("\\n")`', 'after each row'],
      ],
      say: 'Row first, then column. Both start at 0. Backslash n after every row.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int m[2][3] = {{1, 2, 3}, {4, 5, 6}};', 'for (int i = 0; i < 2; i++) {', '  for (int j = 0; j < 3; j++)', '    printf("%d ", m[j][i]);', '  printf("\\n");', '}'],
      bad: 4,
      options: ['    printf("%d ", m[i][j]);', '    printf("%d ", m[i][i]);'],
      answer: 0,
      why: 'i is the row and j is the column, so it is m[i][j]. m[j][i] asks for row 2, which does not exist.',
      say: 'Bug hunt! This table prints the wrong values. Tap the fix.',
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
    int marks[3][3] = {{72, 85, 64}, {90, 58, 77}, {66, 81, 93}};
    for (int i = 0; i < 3; i++) {
        int total = 0;
        printf("Student %d:", i + 1);
        for (int j = 0; j < 3; j++) {
            printf("%4d", marks[i][j]);
            total += marks[i][j];
        }
        printf("   total %d\\n", total);
    }
    printf("marks[1][2] = %d\\n", marks[1][2]);
    return 0;
}`,
  },
  more: [
    {
      code: ['for (int i = 0; i < 2; i++) {', '  for (int j = 0; j < 3; j++)', '    printf("%d ", m[i][j]);', '  printf(" ");', '}'],
      bad: 4,
      options: ['  printf("\\n");', '  printf("%d", i);'],
      answer: 0,
      why: 'Each row must end with a new line. A space keeps all 6 numbers on one line.',
    },
    {
      code: ['int m[2][3];', 'm[2][3] = 7;  // last box'],
      bad: 2,
      options: ['m[1][2] = 7;  // last box', 'm[3][2] = 7;  // last box'],
      answer: 0,
      why: 'Rows go 0 to 1 and columns go 0 to 2, so the last box is m[1][2].',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int m[2][2] = {{5, 2}, {7, 1}};',
      '    int big = 0;',
      '    for (int i = 0; i < 2; i++) {',
      '        for (int j = 0; j < 2; j++) {',
      '            if (m[i][j] > big) big = m[i][j];',
      '        }',
      '    }',
      '    printf("%d\\n", big);',
      '    return 0;',
      '}',
    ],
    loopLine: 6,
    watch: ['i', 'j', 'big'],
    task: 'Fill i, j, big and T/F at every inner-loop check.',
  },
};
export default short;
