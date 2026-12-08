import type { Short } from '../types';

const RUNS = ['1', '4', '0', '4', '6', '1'];
const DUP = ['7', '3', '9', '3', '5'];

const short: Short = {
  slug: 'frequency-duplicates',
  title: 'Frequency and duplicates',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: '`count[a[i]]++` and a[i] is 4. Which box grows?',
      options: ['count[4]', 'count[i]', 'a[4]'],
      answer: 0,
      say: 'The value 4 comes in. Which counter box goes up by one?',
      cap: [[4.6, 'The value picks the box']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'One tally {per run value}',
      pic: 'notebook-pen',
      cards: [
        ['Runs off a ball', 'a[i]'],
        ["Scorer's tally of 4s", 'count[4]'],
        ['A four is hit', 'count[4]++'],
        ['Tally at the end', 'frequency'],
      ],
      say: 'The scorer keeps one tally per run value. A four adds a stroke to the fours.',
    },
    {
      kind: 'memory',
      d: 9,
      head: 'A box for {every value}',
      rows: [
        { label: 'runs', cells: 7, note: 'possible values', vals: ['0', '1', '2', '3', '4', '5', '6'] },
        { label: 'count', cells: 7, note: 'one tally each', vals: ['0', '0', '0', '0', '0', '0', '0'] },
      ],
      foot: 'int count[7] = {0};',
      say: 'Runs off a ball are 0 to 6, so count gets 7 boxes, all starting at 0.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'The value {picks the box}',
      code: ['int a[6] = {1, 4, 0, 4, 6, 1};', 'int count[7] = {0};', 'for (int i = 0; i < 6; i++)', '  count[a[i]]++;', 'printf("fours: %d", count[4]);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: RUNS }] },
        { at: 1.0, ln: 2, arr: [{ name: 'a', v: RUNS }, { name: 'count', v: ['0', '0', '0', '0', '0', '0', '0'] }] },
        { at: 3.0, ln: 4, arr: [{ name: 'a', v: RUNS, ptr: { i: 0 }, hl: [0] }, { name: 'count', v: ['0', '1', '0', '0', '0', '0', '0'], hl: [1] }] },
        { at: 4.5, arr: [{ name: 'a', v: RUNS, ptr: { i: 1 }, hl: [1] }, { name: 'count', v: ['0', '1', '0', '0', '1', '0', '0'], hl: [4] }] },
        { at: 6.3, arr: [{ name: 'a', v: RUNS, ptr: { i: 2 }, hl: [2] }, { name: 'count', v: ['1', '1', '0', '0', '1', '0', '0'], hl: [0] }] },
        { at: 6.9, arr: [{ name: 'a', v: RUNS, ptr: { i: 3 }, hl: [3] }, { name: 'count', v: ['1', '1', '0', '0', '2', '0', '0'], hl: [4] }] },
        { at: 7.8, arr: [{ name: 'a', v: RUNS, ptr: { i: 4 }, hl: [4] }, { name: 'count', v: ['1', '1', '0', '0', '2', '0', '1'], hl: [6] }] },
        { at: 8.4, arr: [{ name: 'a', v: RUNS, ptr: { i: 5 }, hl: [5] }, { name: 'count', v: ['1', '2', '0', '0', '2', '0', '1'], hl: [1] }] },
        { at: 9.6, ln: 5, arr: [{ name: 'a', v: RUNS }, { name: 'count', v: ['1', '2', '0', '0', '2', '0', '1'], ok: [4] }] },
        { at: 11.0, out: 'fours: 2' },
      ],
      say: 'Each value picks its own counter. 1 bumps count 1, 4 bumps count 4, then 0, 4 again, 6 and 1. count 4 ends at 2.',
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Duplicates: {check each pair}',
      code: ['int a[5] = {7, 3, 9, 3, 5};', 'for (int i = 0; i < 5; i++)', '  for (int j = i + 1; j < 5; j++)', '    if (a[i] == a[j])', '      printf("dup %d", a[i]);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: DUP }] },
        { at: 1.0, ln: 2, arr: [{ name: 'a', v: DUP, ptr: { i: 0 } }] },
        { at: 1.8, ln: 3, arr: [{ name: 'a', v: DUP, ptr: { i: 0, j: 1 }, hl: [0, 1] }] },
        { at: 4.8, ln: 4, check: ['7 == 3', false] },
        { at: 5.2, arr: [{ name: 'a', v: DUP, ptr: { i: 0, j: 2 }, hl: [0, 2] }], check: ['7 == 9', false] },
        { at: 5.6, arr: [{ name: 'a', v: DUP, ptr: { i: 0, j: 3 }, hl: [0, 3] }], check: ['7 == 3', false] },
        { at: 6.0, arr: [{ name: 'a', v: DUP, ptr: { i: 0, j: 4 }, hl: [0, 4] }], check: ['7 == 5', false] },
        { at: 7.1, arr: [{ name: 'a', v: DUP, ptr: { i: 1, j: 2 }, hl: [1, 2] }], check: ['3 == 9', false] },
        { at: 8.2, arr: [{ name: 'a', v: DUP, ptr: { i: 1, j: 3 }, ok: [1, 3] }], check: ['3 == 3', true] },
        { at: 9.1, ln: 5, out: 'dup 3' },
      ],
      say: 'Duplicates: compare each box with the boxes after it. 7 matches none. 3 meets 9, then 3, a duplicate!',
      cap: [[9.9, 'j starts after i']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`count[a[i]]++`', 'tally each value'],
        ['`int count[7] = {0};`', 'one box per value, all 0'],
        ['`j = i + 1`', 'each pair checked once'],
      ],
      say: 'Start every counter at 0. For pairs, j starts after i.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int a[6] = {1, 4, 0, 4, 6, 1};', 'int count[7];', 'for (int i = 0; i < 6; i++)', '  count[a[i]]++;'],
      bad: 2,
      options: ['int count[7] = {0};', 'int count[6] = {0};'],
      answer: 0,
      why: 'Without = {0}, every counter starts with garbage. And the value 6 needs count[6], so count needs 7 boxes.',
      say: 'Bug hunt! These counters show strange big numbers. Tap the fix.',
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
    int runs[12] = {1, 4, 0, 4, 6, 1, 2, 0, 1, 4, 6, 1};
    int count[7] = {0};
    for (int i = 0; i < 12; i++) {
        count[runs[i]]++;
    }
    for (int v = 0; v <= 6; v++) {
        if (count[v] > 0) printf("%d runs: %d ball(s)\\n", v, count[v]);
    }
    return 0;
}`,
  },
  more: [
    {
      code: ['for (int i = 0; i < 5; i++)', '  for (int j = 0; j < 5; j++)', '    if (a[i] == a[j]) dup++;'],
      bad: 2,
      options: ['  for (int j = i + 1; j < 5; j++)', '  for (int j = i; j < 5; j++)'],
      answer: 0,
      why: 'With j from 0, every box matches itself and each pair is counted twice. Start j after i.',
    },
    {
      code: ['int a[4] = {2, 5, 5, 1};', 'int count[5] = {0};', 'for (int i = 0; i < 4; i++)', '  count[a[i]]++;'],
      bad: 2,
      options: ['int count[6] = {0};', 'int count[4] = {0};'],
      answer: 0,
      why: 'The value 5 needs count[5], so count must have 6 boxes: 0 to 5.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int runs[5] = {2, 0, 2, 1, 2};',
      '    int count[3] = {0};',
      '    for (int i = 0; i < 5; i++) {',
      '        count[runs[i]]++;',
      '    }',
      '    printf("%d %d %d\\n", count[0], count[1], count[2]);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'count'],
    task: 'Fill i, count and T/F at every check.',
  },
};
export default short;
