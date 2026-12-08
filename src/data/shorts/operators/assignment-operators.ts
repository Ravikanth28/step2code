import type { Short } from '../types';

const short: Short = {
  slug: 'assignment-operators',
  title: 'Assignment operators',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Metro ride costs 35. Card {balance} now?',
      code: ['int bal = 200;', 'bal -= 35;'],
      options: ['35', '165', '235'],
      answer: 1,
      say: 'Metro card has 200, a ride costs 35. What is left?',
      cap: [[4.6, '-= takes away and stores']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Change it, {store it back}',
      pic: 'train',
      cards: [
        ['Card balance', 'bal'],
        ['Top up ₹100', 'bal += 100'],
        ['Ride ₹35', 'bal -= 35'],
      ],
      say: 'Each top-up or ride takes the old balance, changes it, and stores it back.',
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Right side {first}',
      code: ['int bal = 200;', 'bal = bal + 100;', 'bal -= 35;', 'printf("%d", bal);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'bal', t: 'int', v: '200' }] },
        { at: 1.4, ln: 2, arr: [{ name: 'bal + 100', v: ['200', '+', '100'], hl: [0, 1, 2], noIdx: true }] },
        { at: 3, arr: [{ name: 'bal + 100', v: ['300'], ok: [0], noIdx: true }] },
        { at: 4.6, arr: null, vars: [{ n: 'bal', t: 'int', v: '300', s: 'hot' }] },
        { at: 6.3, ln: 3 },
        { at: 8, vars: [{ n: 'bal', t: 'int', v: '265', s: 'hot' }] },
        { at: 9.3, ln: 4 },
        { at: 9.9, out: '265' },
      ],
      say: 'Right side first: 200 plus 100 is 300, then it goes into bal. Minus equals 35 takes 35 away, 265.',
      cap: [[4.8, 'Value travels right to left']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Shortcuts: {*= /= %=}',
      code: ['int x = 10;', 'x *= 3;', 'x /= 4;', 'x %= 4;', 'printf("%d", x);'],
      steps: [
        { at: 0.2, ln: 1, vars: [{ n: 'x', t: 'int', v: '10' }] },
        { at: 0.6, ln: 2 },
        { at: 1.8, vars: [{ n: 'x', t: 'int', v: '30', s: 'hot' }] },
        { at: 2.8, ln: 3 },
        { at: 4.2, vars: [{ n: 'x', t: 'int', v: '7', s: 'hot' }] },
        { at: 6.4, ln: 4 },
        { at: 7.8, vars: [{ n: 'x', t: 'int', v: '3', s: 'hot' }] },
        { at: 8.6, ln: 5, out: '3' },
      ],
      say: 'Times equals 3 makes 30. Divide equals 4 gives 7, int division. Percent equals 4 leaves 3.',
    },
    {
      kind: 'watch',
      d: 8,
      head: 'The {box} keeps its type',
      code: ['float f = 10 / 4;', 'printf("%.1f", f);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: '10 / 4', v: ['10', '/', '4'], hl: [0, 1, 2], noIdx: true }] },
        { at: 2, arr: [{ name: '10 / 4', v: ['2'], bad: [0], noIdx: true }] },
        { at: 3, arr: null, vars: [{ n: 'f', t: 'float', v: '2.0', s: 'bad' }] },
        { at: 5.2, ln: 2 },
        { at: 5.8, out: '2.0' },
      ],
      say: '10 by 4 is int division, so 2. The float box just gets 2.0.',
      cap: [[6.4, 'Use 10 / 4.0 for 2.5']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`x = 5`', 'put 5 into x'],
        ['`x += 5`', 'same as x = x + 5'],
        ['`5 = x`', 'error: left must be a box'],
      ],
      say: 'Equals stores right into left. Plus equals adds to what is already there.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int bal = 200;', 'bal =- 35;', 'printf("%d", bal);'],
      bad: 2,
      options: ['bal -= 35;', 'bal = -35;'],
      answer: 0,
      why: '=- is just = -35, which throws away the 200. The shortcut is -=, minus first.',
      say: 'Bug hunt! It should print 165, but prints minus 35. Tap the fix.',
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
    int bal = 200;
    bal += 100;      // top up
    printf("After top up: %d\\n", bal);
    bal -= 35;       // one ride
    printf("After a ride: %d\\n", bal);
    bal -= 35;       // ride back
    printf("After return: %d\\n", bal);
    return 0;
}`,
  },
  more: [
    {
      code: ['int a = 5;', '10 = a;', 'printf("%d", a);'],
      bad: 2,
      options: ['a = 10;', 'a == 10;'],
      answer: 0,
      why: 'The left side of = must be a variable. You cannot store a value into the number 10.',
    },
    {
      code: ['int x = 10;', 'x + 5;', 'printf("%d", x);  // want 15'],
      bad: 2,
      options: ['x += 5;', 'x =+ 5;'],
      answer: 0,
      why: 'x + 5 only works out a value and throws it away. x += 5 stores it back in x.',
    },
  ],
};
export default short;
