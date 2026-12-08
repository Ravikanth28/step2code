import type { Short } from '../types';

const short: Short = {
  slug: 'bubble-sort',
  title: 'Bubble sort',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'One {pass} over 5 1 4 2. What do we get?',
      options: ['1 2 4 5', '1 4 2 5', '5 4 2 1'],
      answer: 1,
      say: 'Bubble sort makes one pass over these numbers. What do we get?',
      cap: [[4.6, 'Only 5 is in place']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Swap {neighbours} till sorted',
      pic: 'files',
      pic2: 'list-ordered',
      cards: [
        ['Neighbouring sheets', 'a[j], a[j + 1]'],
        ['Left has more marks?', 'a[j] > a[j + 1]'],
        ['Swap them', 'swap using t'],
        ['Top score at the end', 'one pass done'],
      ],
      say: 'Sort answer sheets by marks: swap neighbours when the left has more. Top score ends last.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Pass 1: {5 bubbles to the end}',
      code: [
        'int a[4] = {5, 1, 4, 2}, t;',
        'for (int j = 0; j < 3; j++)',
        '  if (a[j] > a[j + 1]) {',
        '    t = a[j]; a[j] = a[j + 1];',
        '    a[j + 1] = t;',
        '  }',
        'for (int k = 0; k < 4; k++)',
        '  printf("%d ", a[k]);',
      ],
      steps: [
        { at: 0.2, ln: 1, arr: [{ name: 'a', v: ['5', '1', '4', '2'] }] },
        { at: 0.5, ln: 3, arr: [{ name: 'a', v: ['5', '1', '4', '2'], ptr: { j: 0 }, hl: [0, 1] }], check: ['5 > 1', true] },
        { at: 1.2, ln: 5, arr: [{ name: 'a', v: ['1', '5', '4', '2'], ptr: { j: 0 }, hl: [0, 1] }] },
        { at: 2.5, ln: 3, arr: [{ name: 'a', v: ['1', '5', '4', '2'], ptr: { j: 1 }, hl: [1, 2] }], check: ['5 > 4', true] },
        { at: 3.6, ln: 5, arr: [{ name: 'a', v: ['1', '4', '5', '2'], ptr: { j: 1 }, hl: [1, 2] }] },
        { at: 4.9, ln: 3, arr: [{ name: 'a', v: ['1', '4', '5', '2'], ptr: { j: 2 }, hl: [2, 3] }], check: ['5 > 2', true] },
        { at: 6.0, ln: 5, arr: [{ name: 'a', v: ['1', '4', '2', '5'], ptr: { j: 2 }, hl: [2, 3] }] },
        { at: 7.4, ln: 2, check: null, arr: [{ name: 'a', v: ['1', '4', '2', '5'], ok: [3] }] },
        { at: 10.0, ln: 8 },
        { at: 10.6, out: '1 4 2 5' },
      ],
      say: '5 and 1, swap. 5 and 4, swap. 5 and 2, swap. The biggest, 5, has bubbled to the end.',
      cap: [[11.4, 'Biggest goes last']],
    },
    {
      kind: 'memory',
      d: 9,
      head: 'One pass, {one more in place}',
      rows: [
        { label: 'start', cells: 4, note: 'unsorted', vals: ['5', '1', '4', '2'] },
        { label: 'pass 1', cells: 4, note: '5 settled', vals: ['1', '4', '2', '5'] },
        { label: 'pass 2', cells: 4, note: '4 settled', vals: ['1', '2', '4', '5'] },
        { label: 'pass 3', cells: 4, note: 'all sorted', vals: ['1', '2', '4', '5'] },
      ],
      foot: 'n numbers need n − 1 passes',
      say: 'Each pass settles one more number at the end. Four numbers need just three passes.',
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Two loops: {i passes, j walks}',
      code: [
        'int a[4] = {5, 1, 4, 2}, t;',
        'for (int i = 0; i < 3; i++)',
        '  for (int j = 0; j < 3 - i; j++)',
        '    if (a[j] > a[j + 1]) {',
        '      t = a[j]; a[j] = a[j + 1];',
        '      a[j + 1] = t; }',
        'for (int k = 0; k < 4; k++)',
        '  printf("%d ", a[k]);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: ['5', '1', '4', '2'] }] },
        { at: 1.6, ln: 2, vars: [{ n: 'i', t: 'int', v: '0' }] },
        { at: 2.0, ln: 6, arr: [{ name: 'a', v: ['1', '4', '2', '5'], ok: [3] }] },
        { at: 3.0, ln: 2, vars: [{ n: 'i', t: 'int', v: '1', s: 'hot' }] },
        { at: 3.6, ln: 3, arr: [{ name: 'a', v: ['1', '4', '2', '5'], ptr: { j: 0 }, hl: [0, 1], ok: [3] }] },
        { at: 4.3, ln: 4, arr: [{ name: 'a', v: ['1', '4', '2', '5'], ptr: { j: 1 }, hl: [1, 2], ok: [3] }] },
        { at: 5.0, ln: 6, arr: [{ name: 'a', v: ['1', '2', '4', '5'], ptr: { j: 1 }, ok: [2, 3] }] },
        { at: 5.9, ln: 2, vars: [{ n: 'i', t: 'int', v: '2', s: 'hot' }] },
        { at: 6.5, ln: 3, arr: [{ name: 'a', v: ['1', '2', '4', '5'], ptr: { j: 0 }, hl: [0, 1], ok: [2, 3] }] },
        { at: 7.3, ln: 4, arr: [{ name: 'a', v: ['1', '2', '4', '5'], ok: [0, 1, 2, 3] }] },
        { at: 8.5, ln: 8 },
        { at: 9.2, out: '1 2 4 5' },
      ],
      say: 'Two loops. i counts the passes, and j walks only the unsorted part, which shrinks every pass.',
      cap: [[9.6, 'j < 3 - i: shorter each pass']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`i < n - 1`', 'n − 1 passes'],
        ['`j < n - 1 - i`', 'skip the settled end'],
        ['`a[j] > a[j + 1]`', 'swap: small to big'],
      ],
      say: 'n minus 1 passes. Swap neighbours when the left is bigger.',
    },
    {
      kind: 'bug',
      d: 9,
      code: [
        'for (i = 0; i < n - 1; i++)',
        '  for (j = 0; j < n - 1 - i; j++)',
        '    if (a[j] < a[j + 1]) {',
        '      t = a[j]; a[j] = a[j + 1];',
        '      a[j + 1] = t; }',
      ],
      bad: 3,
      options: ['    if (a[j] > a[j + 1]) {', '    if (a[j] == a[j + 1]) {'],
      answer: 0,
      why: 'To sort small to big, swap when the left one is bigger: a[j] > a[j + 1]. With < it sorts big to small.',
      say: 'Bug hunt! We wanted small to big, but got big to small. Tap the fix.',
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
    int marks[5] = {67, 89, 45, 92, 38};
    int n = 5, t;
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (marks[j] > marks[j + 1]) {
                t = marks[j];
                marks[j] = marks[j + 1];
                marks[j + 1] = t;
            }
        }
        printf("After pass %d: ", i + 1);
        for (int k = 0; k < n; k++) printf("%d ", marks[k]);
        printf("\\n");
    }
    return 0;
}`,
  },
  more: [
    {
      code: ['for (i = 0; i < n - 1; i++)', '  for (j = 0; j < n; j++)', '    if (a[j] > a[j + 1]) {', '      t = a[j]; a[j] = a[j + 1];', '      a[j + 1] = t; }'],
      bad: 2,
      options: ['  for (j = 0; j < n - 1 - i; j++)', '  for (j = 1; j <= n; j++)'],
      answer: 0,
      why: 'When j is n - 1, a[j + 1] is a[n], outside the array. Stop at n - 1 - i.',
    },
    {
      code: ['if (a[j] > a[j + 1]) {', '  t = a[j];', '  a[j] = a[j + 1];', '  a[j + 1] = a[j];', '}'],
      bad: 4,
      options: ['  a[j + 1] = t;', '  a[j] = t;'],
      answer: 0,
      why: 'a[j] was already overwritten. Its old value is saved in t, so a[j + 1] = t.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[4] = {9, 3, 7, 1};',
      '    int n = 4, t;',
      '    for (int i = 0; i < n - 1; i++) {',
      '        for (int j = 0; j < n - 1 - i; j++) {',
      '            if (a[j] > a[j + 1]) {',
      '                t = a[j];',
      '                a[j] = a[j + 1];',
      '                a[j + 1] = t;',
      '            }',
      '        }',
      '    }',
      '    for (int i = 0; i < n; i++) printf("%d ", a[i]);',
      '    printf("\\n");',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'a'],
    task: 'Fill i, a and T/F at every check of the outer loop.',
  },
};
export default short;
