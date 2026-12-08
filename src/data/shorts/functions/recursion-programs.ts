import type { Short } from '../types';

const STACK = 'Call stack';
const FIB = ['4', '3', '2', '2', '1', '1', '0', '1', '0'];

const short: Short = {
  slug: 'recursion-programs',
  title: 'Top 3 recursion programs',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: '0, 1, 1, 2, 3, … What comes {next}?',
      options: ['4', '5', '6'],
      answer: 1,
      say: '0, 1, 1, 2, 3. What comes next?',
      cap: [[4.6, 'Add the two before it']],
    },
    {
      kind: 'story',
      d: 7,
      head: 'One {recipe} for all three',
      pic: 'chef',
      cards: [
        ['0 rotis left: stop', 'base case'],
        ['Make one roti', 'one small step'],
        ['Make the rest', 'smaller call'],
      ],
      say: 'Make one roti, then make the rest the same way, and stop at zero.',
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Fibonacci: {two} calls',
      code: ['int fib(int n) {', '  if (n < 2) return n;', '  return fib(n - 1) + fib(n - 2);', '}', 'printf("%d", fib(4));'],
      steps: [
        { at: 0.3, ln: 5, tree: { v: ['4'], cur: 0 } },
        { at: 1.2, ln: 3, tree: { v: ['4', '3', '2'], hl: [1, 2] } },
        { at: 2.4, tree: { v: ['4', '3', '2', '2', '1', '1', '0'], hl: [3, 4, 5, 6] } },
        { at: 3.6, tree: { v: FIB, hl: [7, 8] } },
        { at: 4.6, ln: 2, tree: { v: FIB, ok: [4, 5, 6, 7, 8] } },
        { at: 6.4, ln: 3, tree: { v: FIB, ok: [1, 2, 3, 4, 5, 6, 7, 8] } },
        { at: 7.6, ln: 5, tree: { v: FIB, ok: [0, 1, 2, 3, 4, 5, 6, 7, 8] }, out: '3' },
      ],
      say: 'Each call makes two smaller calls, until n is below 2. Adding back up, fib of 4 is 3.',
      cap: [[4.8, 'Leaves: n < 2 gives n']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Power: {e} drops by one',
      code: ['int power(int b, int e) {', '  if (e == 0) return 1;', '  return b * power(b, e - 1);', '}', 'printf("%d", power(2, 3));'],
      steps: [
        { at: 0.3, ln: 5, stack: { title: STACK, v: ['main()'], hl: 0 } },
        { at: 0.8, ln: 3, stack: { title: STACK, v: ['main()', 'power(2,3)'], hl: 1 } },
        { at: 1.6, stack: { title: STACK, v: ['main()', 'power(2,3)', 'power(2,2)'], hl: 2 } },
        { at: 2.4, stack: { title: STACK, v: ['main()', 'power(2,3)', 'power(2,2)', 'power(2,1)'], hl: 3 } },
        { at: 3.2, ln: 2, stack: { title: STACK, v: ['main()', 'power(2,3)', 'power(2,2)', 'power(2,1)', 'power(2,0)'], hl: 4 } },
        { at: 4.4, stack: { title: STACK, v: ['main()', 'power(2,3)', 'power(2,2)', 'power(2,1)', 'power(2,0) → 1'], hl: 4 } },
        { at: 6.4, ln: 3, stack: { title: STACK, v: ['main()', 'power(2,3)', 'power(2,2)', 'power(2,1) → 2'], hl: 3 } },
        { at: 7.2, stack: { title: STACK, v: ['main()', 'power(2,3)', 'power(2,2) → 4'], hl: 2 } },
        { at: 8, stack: { title: STACK, v: ['main()', 'power(2,3) → 8'], hl: 1 } },
        { at: 9.2, ln: 5, stack: { title: STACK, v: ['main()'], hl: 0 }, out: '8' },
      ],
      say: 'Each call drops e by 1. At e equals 0 it returns 1. Back up: 2, 4, 8.',
      cap: [[4.6, 'Anything to the power 0 = 1']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Sum of digits: {n % 10}',
      code: ['int sumD(int n) {', '  if (n == 0) return 0;', '  return n % 10 + sumD(n / 10);', '}', 'printf("%d", sumD(472));'],
      steps: [
        { at: 0.3, ln: 5, stack: { title: STACK, v: ['main()'], hl: 0 } },
        { at: 0.9, ln: 3, stack: { title: STACK, v: ['main()', 'sumD(472)'], hl: 1 } },
        { at: 2.2, stack: { title: STACK, v: ['main()', 'sumD(472)', 'sumD(47)'], hl: 2 } },
        { at: 3.4, stack: { title: STACK, v: ['main()', 'sumD(472)', 'sumD(47)', 'sumD(4)'], hl: 3 } },
        { at: 4.6, ln: 2, stack: { title: STACK, v: ['main()', 'sumD(472)', 'sumD(47)', 'sumD(4)', 'sumD(0) → 0'], hl: 4 } },
        { at: 5.9, ln: 3, stack: { title: STACK, v: ['main()', 'sumD(472)', 'sumD(47)', 'sumD(4) → 4'], hl: 3 } },
        { at: 6.8, stack: { title: STACK, v: ['main()', 'sumD(472)', 'sumD(47) → 11'], hl: 2 } },
        { at: 7.6, stack: { title: STACK, v: ['main()', 'sumD(472) → 13'], hl: 1 } },
        { at: 8.6, ln: 5, stack: { title: STACK, v: ['main()'], hl: 0 }, out: '13' },
      ],
      say: 'n mod 10 gives the last digit, n divided by 10 drops it. 2 plus 7 plus 4 is 13.',
      cap: [[2.6, '472 → 2 and 47']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Tiniest case {first}',
      lines: [
        ['fib', '`n < 2` → n'],
        ['power', '`e == 0` → 1'],
        ['sum of digits', '`n == 0` → 0'],
        ['then', 'trust the smaller call'],
      ],
      say: 'Write the tiniest case first, then trust the smaller call.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['int power(int b, int e) {', '  if (e == 0) return 0;', '  return b * power(b, e - 1);', '}', 'printf("%d", power(2, 3));'],
      bad: 2,
      options: ['  if (e == 0) return 1;', '  if (e == 1) return 0;'],
      answer: 0,
      why: 'Any number to the power 0 is 1. Returning 0 makes every product 0.',
      say: 'Bug hunt! power of 2 and 3 prints 0. Find the line and fix it.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int fib(int n) {
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}

int power(int b, int e) {
    if (e == 0) return 1;
    return b * power(b, e - 1);
}

int sumDigits(int n) {
    if (n == 0) return 0;
    return n % 10 + sumDigits(n / 10);
}

int main() {
    for (int i = 0; i <= 6; i++) {
        printf("%d ", fib(i));
    }
    printf("\\n2^5 = %d\\n", power(2, 5));
    printf("Sum of digits of 4729 = %d\\n", sumDigits(4729));
    return 0;
}`,
  },
  more: [
    {
      code: ['int fib(int n) {', '  if (n < 2) return n;', '  return fib(n - 1) + fib(n - 1);', '}'],
      bad: 3,
      options: ['  return fib(n - 1) + fib(n - 2);', '  return fib(n - 1) * 2;'],
      answer: 0,
      why: 'Each Fibonacci number adds the two before it: fib(n - 1) and fib(n - 2).',
    },
    {
      code: ['int sumD(int n) {', '  if (n == 0) return 0;', '  return n / 10 + sumD(n % 10);', '}'],
      bad: 3,
      options: ['  return n % 10 + sumD(n / 10);', '  return n % 10 + sumD(n % 10);'],
      answer: 0,
      why: 'n % 10 is the last digit and n / 10 is the rest. Swapped, the call never gets smaller.',
    },
  ],
};
export default short;
