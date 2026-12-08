import type { Short } from '../types';

const A0 = ['42', '17', '35', '8', '23'];
const A1 = ['8', '17', '35', '42', '23'];
const A3 = ['8', '17', '23', '42', '35'];
const A4 = ['8', '17', '23', '35', '42'];

const short: Short = {
  slug: 'selection-sort',
  title: 'Selection sort',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Selection sort on {5} numbers. Most swaps?',
      options: ['4', '10', '25'],
      answer: 0,
      say: 'Five numbers. At most how many swaps does selection sort need?',
      cap: [[4.6, 'One swap per pass']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Pick the {fastest} of the rest',
      pic: 'timer',
      pic2: 'medal',
      cards: [
        ['Scan every time', 'inner loop: find min'],
        ['Gold to the fastest', 'swap into a[0]'],
        ['Silver: best of rest', 'next pass, a[1]'],
      ],
      say: 'Sports day. Gold to the fastest time, then silver to the fastest of the rest.',
      cap: [[6.4, 'Select the min, every pass']],
    },
    {
      kind: 'watch',
      d: 12,
      head: 'Pass 1: find the {smallest}',
      code: [
        'int a[5] = {42, 17, 35, 8, 23};',
        'int min = 0;',
        'for (int j = 1; j < 5; j++)',
        '  if (a[j] < a[min]) min = j;',
        'int t = a[0];',
        'a[0] = a[min];',
        'a[min] = t;',
        'printf("a[0] = %d", a[0]);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: A0 }] },
        { at: 1.0, ln: 2, arr: [{ name: 'a', v: A0, ptr: { min: 0 }, hl: [0] }] },
        { at: 2.6, ln: 3, arr: [{ name: 'a', v: A0, ptr: { min: 0, j: 1 }, hl: [0, 1] }] },
        { at: 3.8, ln: 4, arr: [{ name: 'a', v: A0, ptr: { min: 1, j: 1 }, hl: [1] }] },
        { at: 4.6, ln: 3, arr: [{ name: 'a', v: A0, ptr: { min: 1, j: 2 }, hl: [1, 2] }] },
        { at: 5.4, ln: 4, arr: [{ name: 'a', v: A0, ptr: { min: 3, j: 3 }, hl: [3] }] },
        { at: 6.4, ln: 3, arr: [{ name: 'a', v: A0, ptr: { min: 3, j: 4 }, hl: [3, 4] }] },
        { at: 7.2, ln: 4, arr: [{ name: 'a', v: A0, ptr: { min: 3 }, hl: [3] }] },
        { at: 8.0, ln: 5 },
        { at: 8.6, ln: 7, arr: [{ name: 'a', v: A1, ok: [0] }] },
        { at: 10.0, ln: 8, out: 'a[0] = 8' },
      ],
      say: 'min marks the smallest box. As j walks on, 17 is smaller, then 8, so min is 3, and one swap puts 8 first.',
      cap: [[10.6, '8 is in its final place']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Each pass fixes {one more} box',
      code: [
        'int a[5] = {42, 17, 35, 8, 23}, k = 0;',
        'for (int i = 0; i < 4; i++) {',
        '  int min = i, t;',
        '  for (int j = i + 1; j < 5; j++)',
        '    if (a[j] < a[min]) min = j;',
        '  t = a[i]; a[i] = a[min]; a[min] = t;',
        '}',
        'while (k < 5) printf("%d ", a[k++]);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: A0 }] },
        { at: 0.9, ln: 2, arr: [{ name: 'a', v: A0, ptr: { i: 0 }, hl: [0] }] },
        { at: 1.6, ln: 6, arr: [{ name: 'a', v: A1, ptr: { i: 0 }, ok: [0] }] },
        { at: 2.5, ln: 3, arr: [{ name: 'a', v: A1, ptr: { i: 1, min: 1 }, hl: [1], ok: [0] }] },
        { at: 3.8, ln: 5, arr: [{ name: 'a', v: A1, ptr: { i: 1, min: 1 }, hl: [1], ok: [0] }] },
        { at: 5.0, ln: 6, arr: [{ name: 'a', v: A1, ptr: { i: 1 }, ok: [0, 1] }] },
        { at: 6.0, ln: 5, arr: [{ name: 'a', v: A1, ptr: { i: 2, min: 4 }, hl: [2, 4], ok: [0, 1] }] },
        { at: 7.0, ln: 6, arr: [{ name: 'a', v: A3, ptr: { i: 2 }, ok: [0, 1, 2] }] },
        { at: 7.8, ln: 5, arr: [{ name: 'a', v: A3, ptr: { i: 3, min: 4 }, hl: [3, 4], ok: [0, 1, 2] }] },
        { at: 8.8, ln: 6, arr: [{ name: 'a', v: A4, ptr: { i: 3 }, ok: [0, 1, 2, 3] }] },
        { at: 10.0, ln: 8, arr: [{ name: 'a', v: A4, ok: [0, 1, 2, 3, 4] }] },
        { at: 10.8, out: '8 17 23 35 42' },
      ],
      say: 'Repeat for every box. Pass 2 finds 17 already in place. Pass 3 brings 23, pass 4 brings 35, and the array is sorted.',
      cap: [[11.4, '5 numbers, only 4 passes']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Sorted already? {Still} scans',
      code: [
        'int a[5] = {8, 17, 23, 35, 42};',
        'int c = 0;',
        'for (int i = 0; i < 4; i++)',
        '  for (int j = i + 1; j < 5; j++)',
        '    c++;  // one compare',
        'printf("%d comparisons", c);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: A4, ok: [0, 1, 2, 3, 4] }] },
        { at: 1.1, ln: 2, vars: [{ n: 'c', t: 'int', v: '0' }] },
        { at: 2.0, ln: 5, vars: [{ n: 'c', t: 'int', v: '4' }] },
        { at: 2.8, ln: 5, vars: [{ n: 'c', t: 'int', v: '7' }] },
        { at: 3.4, ln: 5, vars: [{ n: 'c', t: 'int', v: '9' }] },
        { at: 4.0, ln: 5, vars: [{ n: 'c', t: 'int', v: '10', s: 'hot' }] },
        { at: 4.8, ln: 6, out: '10 comparisons' },
      ],
      say: 'Already sorted? It still makes all 10 comparisons, order n squared, every time.',
      cap: [[6, 'O(n²) even when sorted']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`min = i`', 'start of the unsorted part'],
        ['`a[j] < a[min]`', 'remember the index'],
        ['one swap', 'per pass, at most n − 1'],
        ['O(n²)', 'comparisons, always'],
      ],
      say: 'Find the smallest of the rest, swap once. Always n squared.',
    },
    {
      kind: 'bug',
      d: 9,
      code: [
        'for (int i = 0; i < n - 1; i++) {',
        '  int min = 0;',
        '  for (int j = i + 1; j < n; j++)',
        '    if (a[j] < a[min]) min = j;',
        '  int t = a[i];',
        '  a[i] = a[min];',
        '  a[min] = t;',
        '}',
      ],
      bad: 2,
      options: ['  int min = i;', '  int min = j;'],
      answer: 0,
      why: 'After pass 1, box 0 holds the smallest number, so min = 0 always wins. The search must start at i, the first unsorted box.',
      say: 'Bug hunt! This sort breaks after pass 1. Find the wrong line.',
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
    int a[5] = {42, 17, 35, 8, 23};
    int n = 5;
    for (int i = 0; i < n - 1; i++) {
        int min = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[min]) min = j;
        }
        int t = a[i];
        a[i] = a[min];
        a[min] = t;
        printf("after pass %d: ", i + 1);
        for (int k = 0; k < n; k++) printf("%d ", a[k]);
        printf("\\n");
    }
    return 0;
}`,
  },
  more: [
    {
      code: ['for (int i = 0; i < n - 1; i++) {', '  int min = i;', '  for (int j = 0; j < n; j++)', '    if (a[j] < a[min]) min = j;', '  // swap a[i] and a[min]', '}'],
      bad: 3,
      options: ['  for (int j = i + 1; j < n; j++)', '  for (int j = 1; j < n; j++)'],
      answer: 0,
      why: 'The scan must look only at the unsorted part, after i. Starting at 0 finds a number that is already in place.',
    },
    {
      code: ['int min = i;', 'for (int j = i + 1; j < n; j++)', '  if (a[j] > a[min]) min = j;'],
      bad: 3,
      options: ['  if (a[j] < a[min]) min = j;', '  if (a[j] == a[min]) min = j;'],
      answer: 0,
      why: 'With > it picks the biggest each pass and sorts in descending order. For ascending order, look for the smallest with <.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[5] = {42, 17, 35, 8, 23};',
      '    int min = 0;',
      '    for (int j = 1; j < 5; j++) {',
      '        if (a[j] < a[min]) min = j;',
      '    }',
      '    printf("smallest is a[%d] = %d\\n", min, a[min]);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['j', 'min'],
    task: 'Fill j, min and T/F at every check.',
  },
};
export default short;
