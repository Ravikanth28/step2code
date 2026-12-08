import type { Short } from '../types';

const A = ['12', '45', '7', '23', '56', '89'];

const short: Short = {
  slug: 'what-is-dsa',
  title: 'What is DSA?',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'You press {Undo}. Which change goes first?',
      options: ['The first change', 'The last change'],
      answer: 1,
      say: 'You press undo in an editor. Which change disappears first?',
      cap: [[4.6, 'Last in, first out: a stack']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Store it well, {find it fast}',
      pic: 'library',
      cards: [
        ['Books in number order', 'data structure'],
        ['How you find one', 'algorithm'],
        ['Both together', 'DSA'],
      ],
      say: 'The shelf order is the data structure, the way you find a book is the algorithm.',
      cap: [[6, 'How to store, how to solve']],
    },
    {
      kind: 'memory',
      d: 11,
      head: 'Three ways to {store}',
      rows: [
        { label: 'array', cells: 5, note: 'jump to any box', vals: ['67', '89', '45', '92', '78'] },
        { label: 'stack', cells: 3, note: 'last in, first out', vals: ['A', 'B', 'C'] },
        { label: 'queue', cells: 3, note: 'first in, first out', vals: ['1', '2', '3'] },
      ],
      foot: 'Pick the one that fits the job',
      say: 'Array: jump to any box. Stack: last in, first out. Queue: first in, first out, like a ticket line.',
    },
    {
      kind: 'watch',
      d: 14,
      head: 'An algorithm: {linear search}',
      code: ['int a[6] = {12, 45, 7, 23, 56, 89};', 'int key = 56, checks = 0;', 'for (int i = 0; i < 6; i++) {', '  checks++;', '  if (a[i] == key) break;', '}', 'printf("%d checks", checks);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: A }] },
        { at: 1, ln: 2, vars: [{ n: 'key', v: '56' }, { n: 'checks', v: '0' }] },
        { at: 4, ln: 5, arr: [{ name: 'a', v: A, ptr: { i: 0 }, hl: [0] }], vars: [{ n: 'key', v: '56' }, { n: 'checks', v: '1' }] },
        { at: 4.5, arr: [{ name: 'a', v: A, ptr: { i: 1 }, hl: [1] }], vars: [{ n: 'key', v: '56' }, { n: 'checks', v: '2' }] },
        { at: 5, arr: [{ name: 'a', v: A, ptr: { i: 2 }, hl: [2] }], vars: [{ n: 'key', v: '56' }, { n: 'checks', v: '3' }] },
        { at: 5.5, arr: [{ name: 'a', v: A, ptr: { i: 3 }, hl: [3] }], vars: [{ n: 'key', v: '56' }, { n: 'checks', v: '4' }] },
        { at: 6.3, arr: [{ name: 'a', v: A, ptr: { i: 4 }, ok: [4] }], vars: [{ n: 'key', v: '56' }, { n: 'checks', v: '5', s: 'hot' }] },
        { at: 8.2, ln: 7, out: '5 checks' },
      ],
      say: 'Linear search checks every box from the start. 12, 45, 7, 23, then 56, found. That took 5 checks.',
      cap: [[9.5, 'Count the steps']],
    },
    {
      kind: 'watch',
      d: 7,
      head: 'Missing? {Every} box',
      code: ['int a[6] = {12, 45, 7, 23, 56, 89};', 'int key = 99, checks = 0;', 'for (int i = 0; i < 6; i++) {', '  checks++;', '  if (a[i] == key) break;', '}', 'printf("%d checks", checks);'],
      steps: [
        { at: 0.3, ln: 2, arr: [{ name: 'a', v: A }], vars: [{ n: 'key', v: '99' }] },
        { at: 1.2, ln: 5, arr: [{ name: 'a', v: A, bad: [0, 1, 2, 3, 4, 5] }], vars: [{ n: 'checks', v: '6', s: 'hot' }] },
        { at: 3.6, ln: 7, out: '6 checks' },
      ],
      say: 'A missing key means checking all 6 boxes, so n items need n checks.',
    },
    {
      kind: 'rule',
      d: 7,
      head: '{DSA} in one look',
      lines: [
        ['data structure', 'how data is stored'],
        ['algorithm', 'steps to solve it'],
        ['measure', 'count steps as n grows'],
        ['stack / queue', 'LIFO / FIFO'],
      ],
      say: 'Data structure is how you store, algorithm is the steps, and we count them.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int a[6] = {12, 45, 7, 23, 56, 89};', 'int key = 50, checks = 0;', 'for (int i = 0; i <= 6; i++) {', '  checks++;', '  if (a[i] == key) break;', '}'],
      bad: 3,
      options: ['for (int i = 0; i < 6; i++) {', 'for (int i = 1; i <= 6; i++) {'],
      answer: 0,
      why: 'The boxes are a[0] to a[5]. i <= 6 also reads a[6], which is outside the array.',
      say: 'Bug hunt! This loop reads past the end of the array. Fix it.',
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
    int a[8] = {12, 45, 7, 23, 56, 89, 34, 61};
    int key, pos = -1, checks = 0;
    scanf("%d", &key);
    for (int i = 0; i < 8; i++) {
        checks++;
        if (a[i] == key) {
            pos = i;
            break;
        }
    }
    if (pos == -1) printf("%d not found after %d checks\\n", key, checks);
    else printf("%d found at index %d after %d checks\\n", key, pos, checks);
    return 0;
}`,
    input: '56\n',
  },
  more: [
    {
      code: ['int pos = -1;', 'for (int i = 0; i < 6; i++)', '  if (a[i] == key) pos = a[i];', 'printf("%d", pos);'],
      bad: 3,
      options: ['  if (a[i] == key) pos = i;', '  if (a[i] = key) pos = i;'],
      answer: 0,
      why: 'pos should remember the index i where the key was found, not the value in the box.',
    },
    {
      code: ['for (int i = 0; i < 6; i++) {', '  checks++;', '  if (a[i] = key) break;', '}'],
      bad: 3,
      options: ['  if (a[i] == key) break;', '  if (a[i] != key) break;'],
      answer: 0,
      why: 'A single = puts key into the box. == compares the box with key.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[6] = {12, 45, 7, 23, 56, 89};',
      '    int key = 56, checks = 0;',
      '    for (int i = 0; i < 6; i++) {',
      '        checks++;',
      '        if (a[i] == key) break;',
      '    }',
      '    printf("%d checks\\n", checks);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'checks'],
    task: 'Fill i, checks and T/F at every check.',
  },
};
export default short;
