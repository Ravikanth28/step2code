import type { Short } from '../types';

const short: Short = {
  slug: 'ternary-operator',
  title: 'The ?: operator',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Food bill {₹300}. What is the delivery fee?',
      code: ['int bill = 300;', 'int fee = bill >= 200 ? 0 : 30;', 'printf("Fee: %d", fee);'],
      options: ['Fee: 0', 'Fee: 30', 'Fee: 200'],
      answer: 0,
      say: 'Your food bill is 300 rupees. What fee does this print?',
      cap: [[4.6, 'Free! Watch how']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A {one-line} if-else',
      pic: 'bike',
      cards: [
        ['Bill 200 or more?', 'bill >= 200 ?'],
        ['Yes: free delivery', '0'],
        ['No: pay ₹30', ': 30'],
      ],
      say: 'Question mark asks, yes picks the first value, no picks the one after the colon.',
    },
    {
      kind: 'watch',
      d: 13,
      head: '?: {picks} a value',
      code: ['int bill = 300;', 'int fee = bill >= 200 ? 0 : 30;', 'printf("Fee: %d", fee);'],
      steps: [
        { at: 0.4, ln: 1 },
        { at: 0.9, vars: [{ n: 'bill', t: 'int', v: '300' }] },
        { at: 2.4, ln: 2 },
        { at: 4.6, check: ['300 >= 200', true] },
        { at: 8.2, vars: [{ n: 'bill', t: 'int', v: '300' }, { n: 'fee', t: 'int', v: '0', s: 'hot' }] },
        { at: 9.8, ln: 3 },
        { at: 10.4, out: 'Fee: 0' },
      ],
      say: 'bill is 300. Is it at least 200? True, so the first value, 0, goes into fee. Free delivery!',
      cap: [[11, 'Yes value comes after ?']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'False? The {second} value',
      code: ['int bill = 100;', 'int fee = bill >= 200 ? 0 : 30;', 'printf("Fee: %d", fee);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'bill', t: 'int', v: '100' }] },
        { at: 1.2, ln: 2 },
        { at: 2, check: ['100 >= 200', false] },
        { at: 5, vars: [{ n: 'bill', t: 'int', v: '100' }, { n: 'fee', t: 'int', v: '30', s: 'hot' }] },
        { at: 6, ln: 3 },
        { at: 6.6, out: 'Fee: 30' },
      ],
      say: 'At 100, it is false, so fee takes the value after the colon, 30.',
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Keep the {better} test score',
      code: ['int t1 = 68, t2 = 81;', 'int best = t1 > t2 ? t1 : t2;', 'printf("Best: %d", best);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 't1', t: 'int', v: '68' }, { n: 't2', t: 'int', v: '81' }] },
        { at: 1, ln: 2 },
        { at: 2, check: ['68 > 81', false] },
        {
          at: 4.4,
          vars: [
            { n: 't1', t: 'int', v: '68' },
            { n: 't2', t: 'int', v: '81' },
            { n: 'best', t: 'int', v: '81', s: 'good' },
          ],
        },
        { at: 5.4, ln: 3 },
        { at: 6, out: 'Best: 81' },
      ],
      say: '68 greater than 81 is false, so best gets t2, which is 81.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`c ? x : y`', 'x if c is true, else y'],
        ['it gives a value', 'store it or print it'],
        ['short choices', 'use ?:'],
        ['long work', 'use if-else'],
      ],
      say: 'Condition, question mark, yes value, colon, no value, for short choices only.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['int age = 70;', 'int fare = age >= 60 : 20 ? 40;', 'printf("%d", fare);'],
      bad: 2,
      options: ['int fare = age >= 60 ? 20 : 40;', 'int fare = age >= 60 ? 20, 40;'],
      answer: 0,
      why: 'The question mark comes first, then the colon: condition ? yes value : no value.',
      say: 'Bug hunt! This line does not compile. Tap the right fix.',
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
    int bill = 300;
    int fee = (bill >= 200) ? 0 : 30;
    printf("Bill: Rs %d\\n", bill);
    printf("Delivery: Rs %d\\n", fee);
    printf("Total: Rs %d\\n", bill + fee);
    return 0;
}`,
  },
  more: [
    {
      code: ['int a = 4, b = 9;', 'int small = a < b ? b : a;', 'printf("%d", small);'],
      bad: 2,
      options: ['int small = a < b ? a : b;', 'int small = a < b : a ? b;'],
      answer: 0,
      why: 'When a < b is true, the smaller one is a, so a goes right after the ?.',
    },
    {
      code: ['int n = 7;', 'printf("%s", n % 2 ? Odd : Even);'],
      bad: 2,
      options: ['printf("%s", n % 2 ? "Odd" : "Even");', "printf(\"%s\", n % 2 ? 'Odd' : 'Even');"],
      answer: 0,
      why: 'Text values need double quotes, so ?: picks a string for %s.',
    },
  ],
};
export default short;
