import type { Short } from '../types';

const short: Short = {
  slug: 'delete-array',
  title: 'Delete from an array',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Delete {index 1}. What does it print?',
      code: ['int a[5] = {10, 20, 30, 40, 50};'],
      options: ['10 30 40 50', '10 0 30 40 50', '10 30 40 50 50'],
      answer: 0,
      say: 'We delete the box at index 1. What does the array print?',
      cap: [[4.6, 'No hole is left. Watch']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'One leaves, {the rest step up}',
      pic: 'bus',
      pic2: 'users',
      cards: [
        ['Person 1 leaves', 'delete a[1]'],
        ['Next one steps up', 'a[i] = a[i + 1]'],
        ['Front to back', 'i = pos, pos + 1 …'],
        ['Queue is shorter', 'n--'],
      ],
      say: 'At the bus stop, when one person leaves, everyone behind steps forward.',
    },
    {
      kind: 'watch',
      d: 15,
      head: 'Shift left, {from pos}',
      code: [
        'int a[5] = {10, 20, 30, 40, 50};',
        'int n = 5, pos = 1, i;',
        'for (i = pos; i < n - 1; i++)',
        '  a[i] = a[i + 1];',
        'n--;',
        'for (i = 0; i < n; i++)',
        '  printf("%d ", a[i]);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: ['10', '20', '30', '40', '50'] }] },
        { at: 0.9, ln: 2, vars: [{ n: 'n', t: 'int', v: '5' }] },
        { at: 1.0, ln: 3, arr: [{ name: 'a', v: ['10', '20', '30', '40', '50'], ptr: { i: 1 }, hl: [1] }] },
        { at: 3.6, ln: 4, arr: [{ name: 'a', v: ['10', '30', '30', '40', '50'], ptr: { i: 1 }, hl: [1] }] },
        { at: 5.1, arr: [{ name: 'a', v: ['10', '30', '40', '40', '50'], ptr: { i: 2 }, hl: [2] }] },
        { at: 6.8, arr: [{ name: 'a', v: ['10', '30', '40', '50', '50'], ptr: { i: 3 }, hl: [3] }] },
        { at: 7.6, ln: 3, arr: [{ name: 'a', v: ['10', '30', '40', '50', '50'], ptr: { i: 4 } }] },
        { at: 9.6, ln: 5, arr: [{ name: 'a', v: ['10', '30', '40', '50', '50'], ok: [0, 1, 2, 3] }], vars: [{ n: 'n', t: 'int', v: '4', s: 'hot' }] },
        { at: 10.8, ln: 7 },
        { at: 11.4, out: '10 30 40 50' },
      ],
      say: 'Start at the box to delete. Box 1 takes 30, box 2 takes 40, box 3 takes 50. 20 is gone, and n drops to 4.',
      cap: [[12.2, 'The old 20 is overwritten']],
    },
    {
      kind: 'memory',
      d: 9,
      head: 'Size stays, {n shrinks}',
      rows: [
        { label: 'a[5]', cells: 5, note: 'still 5 boxes', vals: ['10', '30', '40', '50', '50'] },
        { label: 'n = 4', cells: 4, note: 'the boxes we use', vals: ['10', '30', '40', '50'] },
      ],
      foot: 'a[4] still holds 50, unused',
      say: 'The array keeps five boxes, and the last still holds 50. n is 4, so we ignore it.',
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Last box? {Just n--}',
      code: [
        'int a[5] = {10, 20, 30, 40, 50};',
        'int n = 5, pos = 4, i;',
        'for (i = pos; i < n - 1; i++)',
        '  a[i] = a[i + 1];',
        'n--;',
        'for (i = 0; i < n; i++)',
        '  printf("%d ", a[i]);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: ['10', '20', '30', '40', '50'] }] },
        { at: 0.8, ln: 2, arr: [{ name: 'a', v: ['10', '20', '30', '40', '50'], ptr: { pos: 4 }, hl: [4] }] },
        { at: 2.8, ln: 3, check: ['4 < 4', false] },
        { at: 4.6, ln: 5, check: null, arr: [{ name: 'a', v: ['10', '20', '30', '40', '50'], ok: [0, 1, 2, 3] }], vars: [{ n: 'n', t: 'int', v: '4', s: 'hot' }] },
        { at: 6.0, ln: 7 },
        { at: 6.6, out: '10 20 30 40' },
      ],
      say: 'Deleting the last box? The loop runs zero times, just n minus minus.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Delete in {2 steps}',
      lines: [
        ['`a[i] = a[i + 1]`', 'shift left, from pos'],
        ['`i < n - 1`', 'stop before the last'],
        ['`n--`', 'one less in use'],
      ],
      say: 'Shift left starting at pos, stop before the last box, then n minus minus.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int a[5] = {10, 20, 30, 40, 50};', 'int n = 5, pos = 1, i;', 'for (i = pos; i < n; i++)', '  a[i] = a[i + 1];', 'n--;'],
      bad: 3,
      options: ['for (i = pos; i < n - 1; i++)', 'for (i = pos; i <= n; i++)'],
      answer: 0,
      why: 'When i is n - 1, a[i + 1] is a[5], which is past the end. Stop at i < n - 1.',
      say: 'Bug hunt! This delete reads one box past the end. Tap the fix.',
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
    int a[6] = {10, 20, 30, 40, 50, 60};
    int n = 6, pos, i;
    printf("Index to delete: ");
    scanf("%d", &pos);
    if (pos < 0 || pos >= n) {
        printf("Invalid index\\n");
        return 0;
    }
    for (i = pos; i < n - 1; i++) {
        a[i] = a[i + 1];
    }
    n--;
    for (i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
    input: '1\n',
  },
  more: [
    {
      code: ['for (i = pos; i < n - 1; i++)', '  a[i] = a[i + 1];', 'n++;'],
      bad: 3,
      options: ['n--;', 'n = 0;'],
      answer: 0,
      why: 'After a delete, one box fewer is in use, so n goes down, not up.',
    },
    {
      code: ['for (i = pos; i < n - 1; i++)', '  a[i + 1] = a[i];', 'n--;'],
      bad: 2,
      options: ['  a[i] = a[i + 1];', '  a[i] = a[i - 1];'],
      answer: 0,
      why: 'Delete pulls each value one step left: the box at i takes the value on its right.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[5] = {4, 9, 16, 25, 36};',
      '    int n = 5, pos = 1, i;',
      '    for (i = pos; i < n - 1; i++) {',
      '        a[i] = a[i + 1];',
      '    }',
      '    n--;',
      '    for (i = 0; i < n; i++) printf("%d ", a[i]);',
      '    printf("\\n");',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'a'],
    task: 'Fill i, a and T/F at every check.',
  },
};
export default short;
