import type { Short } from '../types';

const B0 = [
  ['1', '2'],
  ['3', '4'],
];
const B1 = [
  ['5', '6'],
  ['7', '8'],
];
const ALL: [number, number][] = [
  [0, 0],
  [0, 1],
  [1, 0],
  [1, 1],
];
const T_INIT = ['int t[2][2][2] = {{{1, 2}, {3, 4}},', '                  {{5, 6}, {7, 8}}};'];
const v = (b: string, r: string, c: string) => [
  { n: 'b', t: 'int', v: b },
  { n: 'r', t: 'int', v: r },
  { n: 'c', t: 'int', v: c },
];

const short: Short = {
  slug: '3d-arrays',
  title: '3D arrays',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: '`int t[2][3][4];` How many boxes?',
      options: ['9', '24', '234'],
      answer: 1,
      say: 'Two blocks, three rows, four columns. How many boxes in all?',
      cap: [[4.6, '2 × 3 × 4 = 24']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Three numbers, {one flat}',
      pic: 'building',
      cards: [
        ['Tower', 'first index'],
        ['Floor in that tower', 'second index'],
        ['Flat on that floor', 'third index'],
      ],
      say: 'In a housing society, a flat needs three numbers: tower, floor and flat.',
    },
    {
      kind: 'memory',
      d: 9,
      head: 'Block, row, {column}',
      rows: [
        { label: 't[0][0]', cells: 2, note: 'block 0 · row 0', vals: ['1', '2'] },
        { label: 't[0][1]', cells: 2, note: 'block 0 · row 1', vals: ['3', '4'] },
        { label: 't[1][0]', cells: 2, note: 'block 1 · row 0', vals: ['5', '6'] },
        { label: 't[1][1]', cells: 2, note: 'block 1 · row 1', vals: ['7', '8'] },
      ],
      foot: '2 × 2 × 2 = 8 boxes, one after another',
      say: 'Each block is a 2D table. In RAM, the 8 boxes sit one after another, block 0 first.',
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Read the indexes {left to right}',
      code: [...T_INIT, 'printf("%d", t[1][0][1]);'],
      steps: [
        { at: 0.3, ln: 1, grid: { name: 'block 0', v: B0 } },
        { at: 0.9, ln: 2, grid: { name: 'block 1', v: B1 } },
        { at: 2.3, ln: 3, vars: [{ n: 'block', v: '1', s: 'hot' }] },
        { at: 3.0, vars: [{ n: 'block', v: '1' }, { n: 'row', v: '0', s: 'hot' }], grid: { name: 'block 1', v: B1, ok: [[0, 0], [0, 1]] } },
        {
          at: 4.0,
          vars: [
            { n: 'block', v: '1' },
            { n: 'row', v: '0' },
            { n: 'col', v: '1', s: 'hot' },
          ],
          grid: { name: 'block 1', v: B1, hl: [[0, 1]] },
        },
        { at: 6.3, out: '6' },
      ],
      say: 'Read left to right. Block 1, row 0, column 1. That box holds 6.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Three indexes, {three loops}',
      code: [...T_INIT, 'for (int b = 0; b < 2; b++)', '  for (int r = 0; r < 2; r++)', '    for (int c = 0; c < 2; c++)', '      printf("%d ", t[b][r][c]);'],
      steps: [
        { at: 0.3, ln: 1, grid: { name: 'block 0', v: B0 } },
        { at: 1.4, ln: 3, vars: [{ n: 'b', t: 'int', v: '0' }] },
        { at: 1.8, ln: 4, vars: [{ n: 'b', t: 'int', v: '0' }, { n: 'r', t: 'int', v: '0' }] },
        { at: 2.2, ln: 5, vars: v('0', '0', '0') },
        { at: 2.6, ln: 6, grid: { name: 'block 0', v: B0, hl: [[0, 0]] }, out: '1' },
        { at: 3.2, vars: v('0', '0', '1'), grid: { name: 'block 0', v: B0, hl: [[0, 1]] }, out: '1 2' },
        { at: 4.7, vars: v('0', '1', '0'), grid: { name: 'block 0', v: B0, hl: [[1, 0]] }, out: '1 2 3' },
        { at: 5.1, vars: v('0', '1', '1'), grid: { name: 'block 0', v: B0, hl: [[1, 1]] }, out: '1 2 3 4' },
        { at: 5.5, vars: v('1', '0', '0'), grid: { name: 'block 1', v: B1, hl: [[0, 0]] }, out: '1 2 3 4 5' },
        { at: 6.1, vars: v('1', '0', '1'), grid: { name: 'block 1', v: B1, hl: [[0, 1]] }, out: '1 2 3 4 5 6' },
        { at: 6.7, vars: v('1', '1', '0'), grid: { name: 'block 1', v: B1, hl: [[1, 0]] }, out: '1 2 3 4 5 6 7' },
        { at: 7.3, vars: v('1', '1', '1'), grid: { name: 'block 1', v: B1, hl: [[1, 1]] }, out: '1 2 3 4 5 6 7 8' },
        { at: 8.0, grid: { name: 'block 1', v: B1, ok: ALL } },
      ],
      say: 'Three indexes, three loops. c changes fastest, then r, then b, like seconds, minutes and hours. All 8 boxes print in order.',
      cap: [[9.0, 'Last index spins fastest']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`int t[2][3][4];`', '2 × 3 × 4 = 24 boxes'],
        ['`t[b][r][c]`', 'block, row, column'],
        ['3 loops', 'last index runs fastest'],
      ],
      say: 'Block, row, column. Three loops, and the last index changes fastest.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['int t[2][2] = {{{1, 2}, {3, 4}},', '               {{5, 6}, {7, 8}}};', 'printf("%d", t[1][1][0]);'],
      bad: 1,
      options: ['int t[2][2][2] = {{{1, 2}, {3, 4}},', 'int t[8] = {{{1, 2}, {3, 4}},'],
      answer: 0,
      why: 'The values have three levels of braces and printf uses three indexes, so t needs three sizes: [2][2][2].',
      say: 'Bug hunt! This program does not compile. Find the wrong line.',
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
    // people living in each flat: 2 towers, 2 floors, 3 flats
    int people[2][2][3] = {{{3, 4, 2}, {5, 1, 4}}, {{2, 2, 6}, {3, 5, 4}}};
    for (int b = 0; b < 2; b++) {
        int total = 0;
        for (int f = 0; f < 2; f++) {
            for (int r = 0; r < 3; r++) {
                total += people[b][f][r];
            }
        }
        printf("Tower %d: %d people\\n", b, total);
    }
    printf("Tower 1, floor 0, flat 2: %d people\\n", people[1][0][2]);
    printf("sizeof(people) = %d bytes\\n", sizeof(people));
    return 0;
}`,
  },
  more: [
    {
      code: ['int t[2][3][4];', 't[2][3][4] = 5;  // last box'],
      bad: 2,
      options: ['t[1][2][3] = 5;  // last box', 't[2][2][3] = 5;  // last box'],
      answer: 0,
      why: 'Every index starts at 0, so the last box is one less in each place: t[1][2][3].',
    },
    {
      code: ['int t[2][3][4];', 'for (b = 0; b < 2; b++)', '  for (r = 0; r < 4; r++)', '    for (c = 0; c < 4; c++)', '      t[b][r][c] = 0;'],
      bad: 3,
      options: ['  for (r = 0; r < 3; r++)', '  for (r = 0; r < 2; r++)'],
      answer: 0,
      why: 'Each loop must match its own size: b < 2, r < 3, c < 4.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int t[2][2][2] = {{{2, 1}, {0, 3}}, {{4, 4}, {1, 2}}};',
      '    for (int b = 0; b < 2; b++) {',
      '        int sum = 0;',
      '        for (int r = 0; r < 2; r++) {',
      '            for (int c = 0; c < 2; c++) {',
      '                sum += t[b][r][c];',
      '            }',
      '        }',
      '        printf("Block %d sum: %d\\n", b, sum);',
      '    }',
      '    return 0;',
      '}',
    ],
    loopLine: 6,
    watch: ['b', 'r', 'sum'],
    task: 'Fill b, r, sum and T/F at every check of the r loop.',
  },
};
export default short;
