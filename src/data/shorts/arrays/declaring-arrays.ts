import type { Short } from '../types';

const short: Short = {
  slug: 'declaring-arrays',
  title: 'Declaring arrays',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: '`int a[5] = {7, 3};` What is {a[4]}?',
      options: ['3', '0', 'garbage'],
      answer: 1,
      say: 'Only two values for five boxes. What is in the last box?',
      cap: [[4.6, 'The rest become 0']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A board with {old chalk}',
      pic: 'layout',
      cards: [
        ['Board split in 5', 'int a[5];'],
        ['Old chalk still there', 'garbage values'],
        ['Write all at the start', 'initialise'],
      ],
      say: "Five columns on the board, but the last class's chalk is still there.",
      cap: [[6.6, 'Never read before writing']],
    },
    {
      kind: 'memory',
      d: 11,
      head: 'Four ways to {start}',
      rows: [
        { label: 'empty', cells: 5, note: 'int a[5];', vals: ['?', '?', '?', '?', '?'] },
        { label: 'full', cells: 5, note: '= {1,2,3,4,5}', vals: ['1', '2', '3', '4', '5'] },
        { label: 'short', cells: 5, note: '= {7, 3}', vals: ['7', '3', '0', '0', '0'] },
        { label: 'no size', cells: 3, note: 'a[] = {4,8,15}', vals: ['4', '8', '15'] },
      ],
      foot: '? = garbage: never read it',
      say: 'Empty boxes hold garbage, a full list fills them all, a short list pads with 0, and no size lets C count.',
    },
    {
      kind: 'watch',
      d: 12,
      head: 'A short list, {the rest are 0}',
      code: ['int a[5] = {7, 3};', 'for (int i = 0; i < 5; i++)', '  printf("%d ", a[i]);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: ['7', '3', '0', '0', '0'] }] },
        { at: 4.4, arr: [{ name: 'a', v: ['7', '3', '0', '0', '0'], hl: [0, 1] }] },
        { at: 8.2, arr: [{ name: 'a', v: ['7', '3', '0', '0', '0'], hl: [0, 1], ok: [2, 3, 4] }] },
        { at: 9.6, ln: 3, out: '7 3 0 0 0 ' },
      ],
      say: 'The list has only 7 and 3. They go into a of 0 and a of 1, and every other box gets 0.',
      cap: [[10.4, 'Short list → rest are 0']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'No size? {C counts}',
      code: ['int a[] = {4, 8, 15};', 'int n = sizeof(a) / sizeof(a[0]);', 'printf("%d boxes", n);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: ['4', '8', '15'] }] },
        { at: 3.0, ln: 2, vars: [{ n: 'n', t: 'int', v: '3', s: 'hot' }] },
        { at: 5.2, ln: 3, out: '3 boxes' },
      ],
      say: 'Leave the size empty, and C counts the list for you. Here, 3 boxes.',
      cap: [[6.4, 'Empty [ ]: C counts']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Ways to {declare}',
      lines: [
        ['`int a[5];`', 'garbage inside'],
        ['`int a[5] = {0};`', 'all zeros'],
        ['`int a[5] = {7, 3};`', 'the rest become 0'],
        ['`int a[] = {4, 8};`', 'C counts: 2 boxes'],
      ],
      say: 'Use braces with 0 for all zeros, and never read garbage.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['int total[3];', 'for (int i = 0; i < 3; i++)', '  total[i] += 10;', 'printf("%d", total[0]);'],
      bad: 1,
      options: ['int total[3] = {0};', 'int total[3] = 10;'],
      answer: 0,
      why: 'Without a list the boxes hold garbage, and += adds to it. = {0} starts every box at 0.',
      say: 'Bug hunt! The totals come out as strange huge numbers. Find the wrong line.',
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
    int full[5] = {10, 20, 30, 40, 50};
    int part[5] = {7, 3};
    int zero[5] = {0};
    int list[] = {4, 8, 15};
    int n = sizeof(list) / sizeof(list[0]);
    printf("i  full part zero\\n");
    for (int i = 0; i < 5; i++) {
        printf("%d  %d   %d    %d\\n", i, full[i], part[i], zero[i]);
    }
    printf("list has %d boxes\\n", n);
    return 0;
}`,
  },
  more: [
    {
      code: ['int a[3] = {1, 2, 3, 4};', 'printf("%d", a[0]);'],
      bad: 1,
      options: ['int a[4] = {1, 2, 3, 4};', 'int a[3] = {1, 2, 3, 4, 0};'],
      answer: 0,
      why: 'A list cannot be longer than the size. 4 values need at least 4 boxes.',
    },
    {
      code: ['int a[3];', 'a = {5, 6, 7};', 'printf("%d", a[0]);'],
      bad: 2,
      options: ['a[0] = 5; a[1] = 6; a[2] = 7;', 'a[3] = {5, 6, 7};'],
      answer: 0,
      why: 'A { } list works only when the array is created. Later, fill the boxes one by one.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[4] = {6, 2};',
      '    int s = 0;',
      '    for (int i = 0; i < 4; i++) {',
      '        s = s + a[i];',
      '    }',
      '    printf("%d\\n", s);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 's'],
    task: 'Fill i, s and T/F at every check. Boxes not in the list are 0.',
  },
};
export default short;
