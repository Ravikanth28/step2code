import type { Short } from '../types';

const A = ['3', '1', '4', '2'];

const short: Short = {
  slug: 'tracing-arrays',
  title: 'Tracing an array',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'After the loop, what is {a[3]}?',
      code: ['int a[4] = {3, 1, 4, 2};', 'for (i = 1; i < 4; i++)', '  a[i] = a[i] + a[i - 1];'],
      options: ['6', '10', '2'],
      answer: 1,
      say: 'Each box adds the box before it. What is a of 3?',
      cap: [[4.6, 'It uses the NEW a[2]']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Runs per over → {total}',
      pic: 'table',
      cards: [
        ['Runs in over i', 'a[i]'],
        ['Total after over i', 'a[i] + a[i - 1]'],
        ['Board after each over', 'one trace row'],
      ],
      say: 'The scoreboard turns runs per over into a running total, over by over.',
      cap: [[6.6, 'Total = this over + last total']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Work out the {index} first',
      code: ['int a[4] = {3, 1, 4, 2};', 'int i = 1;', 'printf("%d", a[i + 1]);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: A }] },
        { at: 1.6, ln: 2, vars: [{ n: 'i', t: 'int', v: '1' }] },
        { at: 4.4, ln: 3, vars: [{ n: 'i', t: 'int', v: '1' }, { n: 'i + 1', v: '2', s: 'hot' }] },
        { at: 6.2, arr: [{ name: 'a', v: A, hl: [2] }] },
        { at: 7.0, out: '4' },
      ],
      say: 'Index first. i is 1, so a of i plus 1 is a of 2.',
      cap: [[5.2, 'a[i + 1] → a[2]']],
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Later rounds read {new} values',
      code: ['int a[4] = {3, 1, 4, 2};', 'for (int i = 1; i < 4; i++)', '  a[i] = a[i] + a[i - 1];', 'printf("%d", a[3]);'],
      steps: [
        { at: 0.3, ln: 2, arr: [{ name: 'a', v: A, ptr: { i: 1 } }] },
        { at: 1.2, ln: 3, arr: [{ name: 'a', v: A, ptr: { i: 1 }, hl: [0, 1] }] },
        { at: 3.6, ln: 3, arr: [{ name: 'a', v: ['3', '4', '4', '2'], ptr: { i: 1 }, ok: [1] }] },
        { at: 5.0, ln: 3, arr: [{ name: 'a', v: ['3', '4', '4', '2'], ptr: { i: 2 }, hl: [1, 2] }] },
        { at: 9.4, ln: 3, arr: [{ name: 'a', v: ['3', '4', '8', '2'], ptr: { i: 2 }, ok: [2] }] },
        { at: 10.7, ln: 3, arr: [{ name: 'a', v: ['3', '4', '8', '10'], ptr: { i: 3 }, ok: [3] }] },
        { at: 12.0, ln: 4, arr: [{ name: 'a', v: ['3', '4', '8', '10'], ok: [3] }], out: '10' },
      ],
      say: 'Round 1, a of 1 becomes 1 plus 3, 4. Round 2 uses that new 4, so a of 2 is 8. Round 3 gives 10.',
      cap: [[12.6, 'Later rounds read NEW values']],
    },
    {
      kind: 'memory',
      d: 10,
      head: 'The trace table: {whole array}',
      rows: [
        { label: 'start', cells: 4, note: 'before the loop', vals: ['3', '1', '4', '2'] },
        { label: 'i = 1', cells: 4, note: 'a[1] = 1 + 3', vals: ['3', '4', '4', '2'] },
        { label: 'i = 2', cells: 4, note: 'a[2] = 4 + 4', vals: ['3', '4', '8', '2'] },
        { label: 'i = 3', cells: 4, note: 'a[3] = 2 + 8', vals: ['3', '4', '8', '10'] },
      ],
      foot: 'Copy every box, change only one',
      say: 'In your trace table, write all four boxes in every row, and change only the box the code writes.',
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Trace {arrays}',
      lines: [
        ['index first', '`a[i + 1]` → `a[2]`'],
        ['every row', 'write the whole array'],
        ['last round', 'is the index still inside?'],
      ],
      say: 'Index first, whole array every row, and check the last index.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int a[3] = {5, 6, 7}, s = 0;', 'for (int i = 0; i <= 3; i++)', '  s += a[i];', 'printf("%d", s);'],
      bad: 2,
      options: ['for (int i = 0; i < 3; i++)', 'for (int i = 1; i <= 3; i++)'],
      answer: 0,
      why: 'The last round uses i = 3, but the last box is a[2]. i < 3 stops in time.',
      say: 'Bug hunt! The sum is wrong. Check the last round.',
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
    // runs scored in each over
    int a[6] = {4, 7, 2, 10, 6, 9};
    printf("After over 1: total %d\\n", a[0]);
    for (int i = 1; i < 6; i++) {
        a[i] = a[i] + a[i - 1];
        printf("After over %d: total %d\\n", i + 1, a[i]);
    }
    return 0;
}`,
  },
  more: [
    {
      code: ['int a[4] = {1, 2, 3, 4};', '// shift right: want 1 1 2 3', 'for (int i = 0; i < 3; i++)', '  a[i + 1] = a[i];'],
      bad: 3,
      options: ['for (int i = 2; i >= 0; i--)', 'for (int i = 1; i < 4; i++)'],
      answer: 0,
      why: 'Going left to right copies a[0] into every box (1 1 1 1). Shifting right must start from the end.',
    },
    {
      code: ['int a[4] = {3, 1, 4, 2};', 'for (int i = 0; i < 4; i++)', '  a[i] = a[i] + a[i - 1];'],
      bad: 2,
      options: ['for (int i = 1; i < 4; i++)', 'for (int i = 0; i <= 4; i++)'],
      answer: 0,
      why: 'At i = 0, a[i - 1] is a[-1], outside the array. Start at 1 so a[i - 1] is always a real box.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[4] = {2, 5, 1, 6};',
      '    int c = 0;',
      '    for (int i = 1; i < 4; i++) {',
      '        if (a[i] > a[i - 1]) c++;',
      '    }',
      '    printf("%d\\n", c);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'c'],
    task: 'Fill i, c and T/F at every check.',
  },
};
export default short;
