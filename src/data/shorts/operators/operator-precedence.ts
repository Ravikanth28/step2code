import type { Short } from '../types';

const short: Short = {
  slug: 'operator-precedence',
  title: 'Operator precedence',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Average of 40 and 80. What {prints}?',
      code: ['printf("%d", 40 + 80 / 2);'],
      options: ['60', '80'],
      answer: 1,
      say: 'We want the average of 40 and 80. What does this print?',
      cap: [[4.6, '80, not 60! Watch why']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Like {BODMAS} at the shop',
      pic: 'pencil',
      cards: [
        ['3 pens at ₹10', '3 * 10 first'],
        ['A ₹40 notebook', 'then + 40'],
        ['Bill: ₹70', '3 * 10 + 40'],
      ],
      say: '3 pens at 10 and a 40 rupee notebook. Multiply first, then add, so 70.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Watch C {solve} it',
      code: ['int avg = 40 + 80 / 2;', 'printf("%d", avg);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: '40 + 80 / 2', v: ['40', '+', '80', '/', '2'], noIdx: true }] },
        { at: 1.2, arr: [{ name: '40 + 80 / 2', v: ['40', '+', '80', '/', '2'], hl: [2, 3, 4], noIdx: true }] },
        { at: 4.4, arr: [{ name: '40 + 80 / 2', v: ['40', '+', '40'], hl: [2], noIdx: true }] },
        { at: 5.2, arr: [{ name: '40 + 80 / 2', v: ['40', '+', '40'], hl: [0, 1, 2], noIdx: true }] },
        { at: 7.4, arr: [{ name: '40 + 80 / 2', v: ['80'], bad: [0], noIdx: true }] },
        { at: 7.8, vars: [{ n: 'avg', t: 'int', v: '80', s: 'bad' }] },
        { at: 8.6, ln: 2 },
        { at: 9.2, out: '80' },
      ],
      say: 'Divide comes before plus. So 80 by 2 is 40 first, then 40 plus 40 is 80. Not the average!',
      cap: [[9.8, 'Average should be 60']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Brackets go {first}',
      code: ['int avg = (40 + 80) / 2;', 'printf("%d", avg);'],
      steps: [
        { at: 0.3, ln: 1, mark: { ln: 1, s: 'good' }, arr: [{ name: '(40 + 80) / 2', v: ['(40 + 80)', '/', '2'], hl: [0], noIdx: true }] },
        { at: 2.8, arr: [{ name: '(40 + 80) / 2', v: ['120', '/', '2'], hl: [0, 1, 2], noIdx: true }] },
        { at: 5, arr: [{ name: '(40 + 80) / 2', v: ['60'], ok: [0], noIdx: true }], vars: [{ n: 'avg', t: 'int', v: '60', s: 'good' }] },
        { at: 6.2, ln: 2 },
        { at: 6.7, out: '60' },
      ],
      say: 'Brackets first. 40 plus 80 is 120, divided by 2 is 60. Correct!',
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Same level? {Left to right}',
      code: ['printf("%d", 20 - 5 - 3);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: '20 - 5 - 3', v: ['20', '-', '5', '-', '3'], hl: [0, 1, 2], noIdx: true }] },
        { at: 3.6, arr: [{ name: '20 - 5 - 3', v: ['15', '-', '3'], hl: [0, 1, 2], noIdx: true }] },
        { at: 5.4, arr: [{ name: '20 - 5 - 3', v: ['12'], ok: [0], noIdx: true }] },
        { at: 5.8, out: '12' },
      ],
      say: 'Same level goes left to right: 20 minus 5 is 15, minus 3 is 12.',
      cap: [[6.5, 'Not 20 - 2 = 18']],
    },
    {
      kind: 'rule',
      d: 8,
      head: 'The {order}',
      lines: [
        ['`( )`', 'first, always'],
        ['`*  /  %`', 'before + and -'],
        ['Same level', 'left to right'],
        ['`=`', 'last of all'],
      ],
      say: 'Brackets first, then times, divide and percent, then plus and minus. Equals is last.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int a = 70, b = 80, c = 90;', 'int avg = a + b + c / 3;', 'printf("%d", avg);'],
      bad: 2,
      options: ['int avg = (a + b + c) / 3;', 'int avg = a + b + (c / 3);'],
      answer: 0,
      why: '/ runs before +, so only c was divided by 3. Brackets make the sum happen first.',
      say: 'Bug hunt! The average of 70, 80 and 90 should be 80, but prints 180.',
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
    int pens = 3, penRate = 10, notebook = 40;
    int bill = pens * penRate + notebook;
    int wrongAvg = 40 + 80 / 2;
    int rightAvg = (40 + 80) / 2;
    printf("Bill: %d\\n", bill);
    printf("Without brackets: %d\\n", wrongAvg);
    printf("With brackets: %d\\n", rightAvg);
    return 0;
}`,
  },
  more: [
    {
      code: ['int fees = 1000, n = 2;', 'int each = fees + 200 / n; // want 600', 'printf("%d", each);'],
      bad: 2,
      options: ['int each = (fees + 200) / n;', 'int each = fees + (200 / n);'],
      answer: 0,
      why: '/ runs before +, so only 200 was split. Bracket the sum to split the whole amount.',
    },
    {
      code: ['int a = 8, b = 2;', 'int r = a - b * 2;  // want 12', 'printf("%d", r);'],
      bad: 2,
      options: ['int r = (a - b) * 2;', 'int r = a - (b * 2);'],
      answer: 0,
      why: '* runs before -, so b * 2 was done first. Brackets make a - b happen first: 6 * 2 = 12.',
    },
  ],
};
export default short;
