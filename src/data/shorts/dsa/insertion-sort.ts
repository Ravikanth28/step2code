import type { Short } from '../types';

const key = (v: string) => [{ n: 'key', t: 'int', v, s: 'hot' as const }];

const short: Short = {
  slug: 'insertion-sort',
  title: 'Insertion sort',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Already sorted: `12 18 25 31 40`. Shifts?',
      options: ['0', '4', '10'],
      answer: 0,
      say: 'This array is already sorted. How many shifts will insertion sort make?',
      cap: [[4.6, 'Each one stays put']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'New kid joins the {photo line}',
      pic: 'camera',
      pic2: 'users',
      cards: [
        ['Kids already in line', 'sorted part'],
        ['New kid', 'key = a[i]'],
        ['Taller ones step right', 'a[j + 1] = a[j]'],
        ['Kid takes the gap', 'a[j + 1] = key'],
      ],
      say: 'Photo line by height. Taller kids step right, and the new kid fills the gap.',
      cap: [[6.6, 'Shift, then drop in']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Insert {18} into its place',
      code: [
        'int a[5] = {12, 25, 31, 18, 40};',
        'int key = a[3], j = 2;',
        'while (j >= 0 && a[j] > key) {',
        '  a[j + 1] = a[j];',
        '  j--;',
        '}',
        'a[j + 1] = key;',
        'printf("a[1] = %d", a[1]);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: ['12', '25', '31', '18', '40'], ok: [0, 1, 2] }] },
        { at: 0.9, ln: 2, vars: key('18'), arr: [{ name: 'a', v: ['12', '25', '31', '18', '40'], ok: [0, 1, 2], hl: [3], ptr: { j: 2 } }] },
        { at: 2.0, ln: 3, arr: [{ name: 'a', v: ['12', '25', '31', '18', '40'], ok: [0, 1], hl: [2], ptr: { j: 2 } }] },
        { at: 3.3, ln: 4, arr: [{ name: 'a', v: ['12', '25', '31', '31', '40'], ok: [0, 1], hl: [3], ptr: { j: 2 } }] },
        { at: 4.3, ln: 5, arr: [{ name: 'a', v: ['12', '25', '31', '31', '40'], ok: [0, 1], ptr: { j: 1 } }] },
        { at: 5.2, ln: 3, arr: [{ name: 'a', v: ['12', '25', '31', '31', '40'], ok: [0], hl: [1], ptr: { j: 1 } }] },
        { at: 6.4, ln: 4, arr: [{ name: 'a', v: ['12', '25', '25', '31', '40'], ok: [0], hl: [2], ptr: { j: 1 } }] },
        { at: 7.3, ln: 5, arr: [{ name: 'a', v: ['12', '25', '25', '31', '40'], ok: [0], ptr: { j: 0 } }] },
        { at: 8.4, ln: 3, arr: [{ name: 'a', v: ['12', '25', '25', '31', '40'], hl: [0], ptr: { j: 0 } }] },
        { at: 10.0, ln: 7, arr: [{ name: 'a', v: ['12', '18', '25', '31', '40'], ok: [0, 1, 2, 3], ptr: { j: 0 } }] },
        { at: 11.2, ln: 8, out: 'a[1] = 18' },
      ],
      say: 'key saves 18. 31 is bigger, shift it right. 25 is bigger, shift it too. 12 is smaller, so 18 drops into the gap.',
      cap: [[11.6, 'Shift, then drop']],
    },
    {
      kind: 'watch',
      d: 12,
      head: 'The sorted part {grows}',
      code: [
        'int a[5] = {31, 12, 40, 25, 18};',
        'for (int i = 1; i < 5; i++) {',
        '  int key = a[i], j = i - 1;',
        '  while (j >= 0 && a[j] > key) {',
        '    a[j + 1] = a[j]; j--;',
        '  }',
        '  a[j + 1] = key;',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: ['31', '12', '40', '25', '18'], ok: [0] }] },
        { at: 1.2, ln: 2, arr: [{ name: 'a', v: ['31', '12', '40', '25', '18'], ok: [0], hl: [1], ptr: { i: 1 } }] },
        { at: 2.6, ln: 3, vars: key('12') },
        { at: 3.4, ln: 7, arr: [{ name: 'a', v: ['12', '31', '40', '25', '18'], ok: [0, 1], ptr: { i: 1 } }] },
        { at: 4.2, ln: 3, vars: key('40'), arr: [{ name: 'a', v: ['12', '31', '40', '25', '18'], ok: [0, 1], hl: [2], ptr: { i: 2 } }] },
        { at: 4.8, ln: 7, arr: [{ name: 'a', v: ['12', '31', '40', '25', '18'], ok: [0, 1, 2], ptr: { i: 2 } }] },
        { at: 5.3, ln: 3, vars: key('25'), arr: [{ name: 'a', v: ['12', '31', '40', '25', '18'], ok: [0, 1, 2], hl: [3], ptr: { i: 3 } }] },
        { at: 6.6, ln: 7, arr: [{ name: 'a', v: ['12', '25', '31', '40', '18'], ok: [0, 1, 2, 3], ptr: { i: 3 } }] },
        { at: 7.8, ln: 3, vars: key('18'), arr: [{ name: 'a', v: ['12', '25', '31', '40', '18'], ok: [0, 1, 2, 3], hl: [4], ptr: { i: 4 } }] },
        { at: 8.8, ln: 7, arr: [{ name: 'a', v: ['12', '18', '25', '31', '40'], ok: [0, 1, 2, 3, 4], ptr: { i: 4 } }] },
        { at: 9.8, ln: 8, vars: null, arr: [{ name: 'a', v: ['12', '18', '25', '31', '40'], ok: [0, 1, 2, 3, 4] }] },
      ],
      say: 'i picks each new number in turn. 12 moves to the front, 40 stays, 25 slides back two places, and 18 slides back three.',
      cap: [[10.4, 'Sorted part grows by one']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Already sorted? {Zero} shifts',
      code: [
        'int a[5] = {12, 18, 25, 31, 40};',
        'int key = a[4], j = 3, shifts = 0;',
        'while (j >= 0 && a[j] > key) {',
        '  a[j + 1] = a[j]; j--; shifts++;',
        '}',
        'printf("%d shifts", shifts);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: ['12', '18', '25', '31', '40'], ok: [0, 1, 2, 3] }] },
        { at: 1.0, ln: 2, vars: [{ n: 'key', t: 'int', v: '40', s: 'hot' }, { n: 'shifts', t: 'int', v: '0' }], arr: [{ name: 'a', v: ['12', '18', '25', '31', '40'], ok: [0, 1, 2], hl: [3, 4], ptr: { j: 3 } }] },
        { at: 2.4, ln: 3, vars: null, check: ['31 > 40', false] },
        { at: 4.2, ln: 6, check: null, vars: [{ n: 'shifts', t: 'int', v: '0', s: 'good' }], arr: [{ name: 'a', v: ['12', '18', '25', '31', '40'], ok: [0, 1, 2, 3, 4] }] },
        { at: 4.8, out: '0 shifts' },
      ],
      say: 'Sorted input? Each number checks its left neighbour once and stays, just n steps.',
      cap: [[5.6, 'Best case: O(n)']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`key = a[i]`', 'save the new one'],
        ['`a[j + 1] = a[j]`', 'bigger ones shift right'],
        ['`a[j + 1] = key`', 'drop into the gap'],
        ['O(n) to O(n²)', 'sorted to reversed'],
      ],
      say: 'Save the key, shift the bigger ones, drop it in the gap.',
    },
    {
      kind: 'bug',
      d: 9,
      code: [
        'for (int i = 1; i < n; i++) {',
        '  int key = a[i], j = i - 1;',
        '  while (a[j] > key && j >= 0) {',
        '    a[j + 1] = a[j];',
        '    j--;',
        '  }',
        '  a[j + 1] = key;',
        '}',
      ],
      bad: 3,
      options: ['  while (j >= 0 && a[j] > key) {', '  while (a[j] > key || j >= 0) {'],
      answer: 0,
      why: 'When j becomes -1, this reads a[-1] before it checks j. Put j >= 0 first: && stops at the first false part.',
      say: 'Bug hunt! When j reaches minus 1, this loop reads outside the array.',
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
    int a[5] = {31, 12, 40, 25, 18};
    int n = 5;
    for (int i = 1; i < n; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
        printf("insert %d: ", key);
        for (int k = 0; k < n; k++) printf("%d ", a[k]);
        printf("\\n");
    }
    return 0;
}`,
  },
  more: [
    {
      code: ['int key = a[i], j = i - 1;', 'while (j >= 0 && a[j] > a[i]) {', '  a[j + 1] = a[j];', '  j--;', '}', 'a[j + 1] = key;'],
      bad: 2,
      options: ['while (j >= 0 && a[j] > key) {', 'while (j >= 0 && a[j] < a[i]) {'],
      answer: 0,
      why: 'The first shift writes over a[i], so the new number is no longer there. Compare with the saved key.',
    },
    {
      code: ['while (j >= 0 && a[j] > key) {', '  a[j + 1] = a[j];', '  j--;', '}', 'a[j] = key;'],
      bad: 5,
      options: ['a[j + 1] = key;', 'a[i] = key;'],
      answer: 0,
      why: 'The loop stops at a[j], the first number that is not bigger. The gap is just after it, at j + 1.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[5] = {31, 12, 40, 25, 18};',
      '    int shifts = 0;',
      '    for (int i = 1; i < 5; i++) {',
      '        int key = a[i];',
      '        int j = i - 1;',
      '        while (j >= 0 && a[j] > key) {',
      '            a[j + 1] = a[j];',
      '            j--;',
      '            shifts++;',
      '        }',
      '        a[j + 1] = key;',
      '    }',
      '    for (int i = 0; i < 5; i++) printf("%d ", a[i]);',
      '    printf("\\n%d shifts\\n", shifts);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'shifts'],
    task: 'Fill i, shifts and T/F at every check.',
  },
};
export default short;
