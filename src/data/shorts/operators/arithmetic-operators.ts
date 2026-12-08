import type { Short } from '../types';

const short: Short = {
  slug: 'arithmetic-operators',
  title: 'Arithmetic operators',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: '47 laddoos, 6 per box. `47 / 6` = ?',
      options: ['7.83', '7', '8'],
      answer: 1,
      say: '47 laddoos, 6 per box. What is 47 by 6 in C?',
      cap: [[4.6, 'Just 7. Where did .83 go?']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Full boxes and {leftovers}',
      pic: 'gift',
      cards: [
        ['Full boxes', '47 / 6 → 7'],
        ['Laddoos left over', '47 % 6 → 5'],
        ['Half a box?', 'not with ints'],
      ],
      say: 'Slash gives the full boxes, 7, and percent gives the leftover laddoos, 5.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'int / int drops the {decimal}',
      code: ['int n = 47, k = 6;', 'int boxes = n / k;', 'int left = n % k;', 'printf("%d %d", boxes, left);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'n', t: 'int', v: '47' }, { n: 'k', t: 'int', v: '6' }] },
        { at: 1.3, ln: 2 },
        { at: 3.6, vars: [{ n: 'n', t: 'int', v: '47' }, { n: 'k', t: 'int', v: '6' }, { n: 'boxes', t: 'int', v: '7', lost: '.83', s: 'bad' }] },
        { at: 6.7, ln: 3, vars: [{ n: 'n', t: 'int', v: '47' }, { n: 'k', t: 'int', v: '6' }, { n: 'boxes', t: 'int', v: '7' }] },
        { at: 7.9, vars: [{ n: 'n', t: 'int', v: '47' }, { n: 'k', t: 'int', v: '6' }, { n: 'boxes', t: 'int', v: '7' }, { n: 'left', t: 'int', v: '5', s: 'hot' }] },
        { at: 9.4, ln: 4 },
        { at: 10.1, out: '7 5' },
      ],
      say: 'Both are ints, so 47 by 6 drops the decimal, and boxes is 7. Percent gives the remainder, 5.',
      cap: [
        [4.2, '.83 thrown away'],
        [10.6, '% = the remainder'],
      ],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'The famous {0%} bug',
      code: ['int got = 45, tot = 50;', 'int pct = got / tot * 100;', 'printf("%d", pct);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'got', t: 'int', v: '45' }, { n: 'tot', t: 'int', v: '50' }] },
        { at: 2, ln: 2, arr: [{ name: 'got / tot * 100', v: ['45', '/', '50', '*', '100'], hl: [0, 1, 2], noIdx: true }] },
        { at: 4.3, arr: [{ name: 'got / tot * 100', v: ['0', '*', '100'], hl: [0, 1, 2], noIdx: true }] },
        { at: 7, arr: [{ name: 'got / tot * 100', v: ['0'], bad: [0], noIdx: true }] },
        { at: 7.4, vars: [{ n: 'got', t: 'int', v: '45' }, { n: 'tot', t: 'int', v: '50' }, { n: 'pct', t: 'int', v: '0', s: 'bad' }] },
        { at: 8.2, ln: 3, arr: null },
        { at: 8.8, out: '0' },
      ],
      say: 'We expect 90. But 45 by 50 is 0 in int maths, and 0 times 100 stays 0.',
      cap: [[9.3, 'Expected 90, got 0']],
    },
    {
      kind: 'watch',
      d: 7,
      head: 'Fix: multiply {first}',
      code: ['int got = 45, tot = 50;', 'int pct = got * 100 / tot;', 'printf("%d", pct);'],
      steps: [
        { at: 0.3, ln: 2, mark: { ln: 2, s: 'good' }, vars: [{ n: 'got', t: 'int', v: '45' }, { n: 'tot', t: 'int', v: '50' }] },
        { at: 1, arr: [{ name: 'got * 100 / tot', v: ['45', '*', '100', '/', '50'], hl: [0, 1, 2], noIdx: true }] },
        { at: 1.8, arr: [{ name: 'got * 100 / tot', v: ['4500', '/', '50'], hl: [0, 1, 2], noIdx: true }] },
        { at: 3, arr: [{ name: 'got * 100 / tot', v: ['90'], ok: [0], noIdx: true }], vars: [{ n: 'got', t: 'int', v: '45' }, { n: 'tot', t: 'int', v: '50' }, { n: 'pct', t: 'int', v: '90', s: 'good' }] },
        { at: 3.8, ln: 3, arr: null },
        { at: 4.3, out: '90' },
      ],
      say: 'Multiply first: 4500 by 50 is 90. Fixed!',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`7 / 2`', '3: int drops .5'],
        ['`7 % 2`', '1: the remainder'],
        ['`7.0 / 2`', '3.5: real division'],
      ],
      say: 'Int by int drops the decimal, percent gives the remainder, a decimal keeps it.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['int sum = 15, n = 2;', 'float avg;', 'avg = sum / n;', 'printf("%.1f", avg);'],
      bad: 3,
      options: ['avg = (float)sum / n;', 'avg = sum % n;'],
      answer: 0,
      why: 'sum / n is int division, so 7.5 becomes 7 before it reaches avg. Cast one side to float first.',
      say: 'Bug hunt! The average should be 7.5, but it prints 7.0. Tap the fix.',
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
    int laddoos = 47, perBox = 6;
    int boxes = laddoos / perBox;
    int left = laddoos % perBox;
    float exact = (float)laddoos / perBox;
    printf("Full boxes: %d\\n", boxes);
    printf("Left over: %d\\n", left);
    printf("Exact: %.2f boxes\\n", exact);
    return 0;
}`,
  },
  more: [
    {
      code: ['int money = 100, pen = 30;', 'int pens = money % pen;', 'printf("%d pens", pens);  // want 3'],
      bad: 2,
      options: ['int pens = money / pen;', 'int pens = money - pen;'],
      answer: 0,
      why: '/ gives how many full pens you can buy, 3. % gives the change left over, 10.',
    },
    {
      code: ['int n = 7;', 'int even = (n / 2 == 0);', 'printf("%d", even);'],
      bad: 2,
      options: ['int even = (n % 2 == 0);', 'int even = (n * 2 == 0);'],
      answer: 0,
      why: 'n % 2 is the remainder, which is 0 only for even numbers. n / 2 is the half, not the remainder.',
    },
  ],
};
export default short;
