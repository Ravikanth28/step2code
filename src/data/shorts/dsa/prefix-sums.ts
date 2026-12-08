import type { Short } from '../types';

const A = ['5', '2', '6', '3', '4'];
const P = ['5', '7', '13', '16', '20'];
const pUpTo = (n: number) => P.map((x, i) => (i < n ? x : ''));

const short: Short = {
  slug: 'prefix-sums',
  title: 'Prefix sums',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Milestones say {42} km and {97} km. Distance?',
      options: ['55 km', '139 km', '97 km'],
      answer: 0,
      say: 'One milestone says 42 kilometres, a later one 97. How far apart?',
      cap: [[4.6, 'Just subtract: 97 − 42']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Milestones are {running totals}',
      pic: 'signpost',
      pic2: 'route',
      cards: [
        ['Length of each stretch', 'a[i]'],
        ['Number on the stone', 'p[i], total so far'],
        ['Distance between two', 'p[r] − p[l − 1]'],
      ],
      say: 'The stones count kilometres from the start city. Any stretch is one subtraction.',
      cap: [[6.2, 'Totals so far = prefix sums']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Build {p} once',
      code: ['int a[5] = {5, 2, 6, 3, 4}, p[5];', 'p[0] = a[0];', 'for (int i = 1; i < 5; i++)', '  p[i] = p[i - 1] + a[i];', 'printf("p[4] = %d", p[4]);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: A }, { name: 'p', v: pUpTo(0) }] },
        { at: 1.6, ln: 2, arr: [{ name: 'a', v: A, hl: [0] }, { name: 'p', v: pUpTo(1), ok: [0] }] },
        { at: 4.2, ln: 3, arr: [{ name: 'a', v: A }, { name: 'p', v: pUpTo(1), ptr: { i: 1 } }] },
        { at: 6.2, ln: 4, arr: [{ name: 'a', v: A, hl: [1] }, { name: 'p', v: pUpTo(2), hl: [0], ok: [1], ptr: { i: 1 } }] },
        { at: 6.8, ln: 4, arr: [{ name: 'a', v: A, hl: [2] }, { name: 'p', v: pUpTo(3), hl: [1], ok: [2], ptr: { i: 2 } }] },
        { at: 7.5, ln: 4, arr: [{ name: 'a', v: A, hl: [3] }, { name: 'p', v: pUpTo(4), hl: [2], ok: [3], ptr: { i: 3 } }] },
        { at: 8.3, ln: 4, arr: [{ name: 'a', v: A, hl: [4] }, { name: 'p', v: P, hl: [3], ok: [4], ptr: { i: 4 } }] },
        { at: 9.4, ln: 5, arr: [{ name: 'a', v: A }, { name: 'p', v: P, ok: [0, 1, 2, 3, 4] }], out: 'p[4] = 20' },
      ],
      say: 'p of 0 is just a of 0. Each next box adds one number to the total before it: 7, 13, 16, 20.',
      cap: [[10.2, 'p[i] = p[i − 1] + a[i]']],
    },
    {
      kind: 'watch',
      d: 12,
      head: 'Any range: {one subtraction}',
      code: ['int p[5] = {5, 7, 13, 16, 20};', 'int l = 1, r = 3;', 'int sum = p[r] - p[l - 1];', 'printf("a[1..3] = %d", sum);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: A }, { name: 'p', v: P }] },
        { at: 1.0, ln: 2, arr: [{ name: 'a', v: A, hl: [1, 2, 3] }, { name: 'p', v: P }] },
        { at: 3.4, ln: 3, arr: [{ name: 'a', v: A, hl: [1, 2, 3] }, { name: 'p', v: P, hl: [3] }] },
        { at: 4.4, ln: 3, arr: [{ name: 'a', v: A, hl: [1, 2, 3] }, { name: 'p', v: P, hl: [3], bad: [0] }] },
        { at: 6.2, vars: [{ n: 'sum', t: 'int', v: '11', s: 'good' }] },
        { at: 7.6, ln: 4, out: 'a[1..3] = 11' },
      ],
      say: 'Sum of boxes 1 to 3? p of 3 is 16, p of 0 is 5, and 16 minus 5 is 11.',
      cap: [[8.6, 'p[r] − p[l − 1]']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Starting at 0? Just {p[r]}',
      code: ['int p[5] = {5, 7, 13, 16, 20};', 'int r = 2;', 'printf("a[0..2] = %d", p[r]);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: A, hl: [0, 1, 2] }, { name: 'p', v: P }] },
        { at: 1.0, ln: 2 },
        { at: 3.0, ln: 3, arr: [{ name: 'a', v: A, hl: [0, 1, 2] }, { name: 'p', v: P, hl: [2] }] },
        { at: 5.0, out: 'a[0..2] = 13' },
      ],
      say: 'Starting at box 0? Nothing to subtract: p of 2 is already 13.',
      cap: [[6.2, 'l = 0: the answer is p[r]']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`p[0] = a[0]`', 'first total'],
        ['`p[i] = p[i-1] + a[i]`', 'build once, O(n)'],
        ['`p[r] - p[l-1]`', 'any range, O(1)'],
        ['`l == 0`', 'just p[r]'],
      ],
      say: 'Build p once, then every range sum is one subtraction.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int p[5] = {5, 7, 13, 16, 20};', 'int l = 1, r = 3;', 'int sum = p[r] - p[l];', 'printf("%d", sum);'],
      bad: 3,
      options: ['int sum = p[r] - p[l - 1];', 'int sum = p[r + 1] - p[l];'],
      answer: 0,
      why: 'p[l] already includes a[l], so subtracting it drops a[l] from the answer. Subtract p[l - 1] instead.',
      say: 'Bug hunt! Boxes 1 to 3 should sum to 11, but this prints 9.',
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
    int a[5] = {5, 2, 6, 3, 4};
    int p[5];
    p[0] = a[0];
    for (int i = 1; i < 5; i++) {
        p[i] = p[i - 1] + a[i];
    }
    printf("p: ");
    for (int i = 0; i < 5; i++) printf("%d ", p[i]);
    printf("\\n");
    int l = 1, r = 3;
    printf("sum of a[%d..%d] = %d\\n", l, r, p[r] - p[l - 1]);
    printf("sum of a[0..2] = %d\\n", p[2]);
    return 0;
}`,
  },
  more: [
    {
      code: ['int a[5] = {5, 2, 6, 3, 4}, p[5];', 'p[0] = a[0];', 'for (int i = 0; i < 5; i++)', '  p[i] = p[i - 1] + a[i];'],
      bad: 3,
      options: ['for (int i = 1; i < 5; i++)', 'for (int i = 0; i < 4; i++)'],
      answer: 0,
      why: 'p[0] is set before the loop. Starting at i = 0 reads p[-1], outside the array.',
    },
    {
      code: ['p[0] = a[0];', 'for (int i = 1; i < 5; i++)', '  p[i] = p[i - 1] + a[i - 1];'],
      bad: 3,
      options: ['  p[i] = p[i - 1] + a[i];', '  p[i] = a[i - 1] + a[i];'],
      answer: 0,
      why: 'p[i - 1] already holds a[i - 1]. Add the new number, a[i].',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[5] = {5, 2, 6, 3, 4};',
      '    int p[5];',
      '    int s = 0;',
      '    for (int i = 0; i < 5; i++) {',
      '        s = s + a[i];',
      '        p[i] = s;',
      '    }',
      '    printf("sum of a[1..3] = %d\\n", p[3] - p[0]);',
      '    return 0;',
      '}',
    ],
    loopLine: 6,
    watch: ['i', 's'],
    task: 'Fill i, s (the total so far) and T/F at every check.',
  },
};
export default short;
