import type { Short } from '../types';

const STACK = 'Call stack';

const short: Short = {
  slug: 'recursion-basics',
  title: 'Recursion',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What does `fact(3)` return?',
      code: ['int fact(int n) {', '  if (n <= 1) return 1;', '  return n * fact(n - 1);', '}'],
      options: ['3', '6', 'Error'],
      answer: 1,
      say: 'fact calls itself. What does fact of 3 return?',
      cap: [[4.6, '3 × 2 × 1 = 6']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Down the {stepwell} and back',
      pic: 'footprints',
      pic2: 'droplets',
      cards: [
        ['One step down', 'call with n - 1'],
        ['Reach the water', 'base case'],
        ['Climb back up', 'answers return'],
      ],
      say: 'Go down a stepwell one step at a time, reach the water, then climb back.',
      cap: [[6, 'Same step, smaller each time']],
    },
    {
      kind: 'watch',
      d: 15,
      head: 'Calls {pile up}, then return',
      code: ['int fact(int n) {', '  if (n <= 1) return 1;', '  return n * fact(n - 1);', '}', 'printf("%d", fact(3));'],
      steps: [
        { at: 0.3, ln: 5, stack: { title: STACK, v: ['main()'], hl: 0 } },
        { at: 0.9, ln: 2, stack: { title: STACK, v: ['main()', 'fact(3)'], hl: 1 }, check: ['3 <= 1', false] },
        { at: 1.8, ln: 3 },
        { at: 2.6, ln: 2, stack: { title: STACK, v: ['main()', 'fact(3)', 'fact(2)'], hl: 2 }, check: ['2 <= 1', false] },
        { at: 3.4, ln: 3 },
        { at: 4.2, ln: 2, stack: { title: STACK, v: ['main()', 'fact(3)', 'fact(2)', 'fact(1)'], hl: 3 }, check: ['1 <= 1', true] },
        { at: 5.6, stack: { title: STACK, v: ['main()', 'fact(3)', 'fact(2)', 'fact(1) → 1'], hl: 3 } },
        { at: 8.3, ln: 3, check: null, stack: { title: STACK, v: ['main()', 'fact(3)', 'fact(2) → 2'], hl: 2 } },
        { at: 10.4, stack: { title: STACK, v: ['main()', 'fact(3) → 6'], hl: 1 } },
        { at: 12.2, ln: 5, stack: { title: STACK, v: ['main()'], hl: 0 }, out: '6' },
      ],
      say: 'fact of 3 needs fact of 2, which needs fact of 1. The base case returns 1. Then 2 times 1 is 2, and 3 times 2 is 6.',
      cap: [[6, 'Base case: no more calls']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Print on the {way down}',
      code: ['void down(int n) {', '  if (n == 0) return;', '  printf("%d ", n);', '  down(n - 1);', '}', 'down(3);'],
      steps: [
        { at: 0.3, ln: 6, stack: { title: STACK, v: ['main()'], hl: 0 } },
        { at: 0.8, ln: 3, stack: { title: STACK, v: ['main()', 'down(3)'], hl: 1 }, out: '3' },
        { at: 2.2, ln: 4 },
        { at: 2.8, ln: 3, stack: { title: STACK, v: ['main()', 'down(3)', 'down(2)'], hl: 2 }, out: '3 2' },
        { at: 3.8, ln: 3, stack: { title: STACK, v: ['main()', 'down(3)', 'down(2)', 'down(1)'], hl: 3 }, out: '3 2 1' },
        { at: 5.2, ln: 2, stack: { title: STACK, v: ['main()', 'down(3)', 'down(2)', 'down(1)', 'down(0)'], hl: 4 } },
        { at: 6.6, ln: 6, stack: { title: STACK, v: ['main()'], hl: 0 } },
      ],
      say: 'down prints n, then calls itself with n minus 1, until n is 0.',
      cap: [[5.6, 'n is 0: stop']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'No base case = {crash}',
      code: ['int sum(int n) {', '  return n + sum(n - 1);', '}', 'printf("%d", sum(3));'],
      steps: [
        { at: 0.3, ln: 4, stack: { title: STACK, v: ['main()'], hl: 0 } },
        { at: 1, ln: 2, stack: { title: STACK, v: ['main()', 'sum(3)'], hl: 1 } },
        { at: 1.8, stack: { title: STACK, v: ['main()', 'sum(3)', 'sum(2)'], hl: 2 } },
        { at: 2.6, stack: { title: STACK, v: ['main()', 'sum(3)', 'sum(2)', 'sum(1)'], hl: 3 } },
        { at: 3.4, stack: { title: STACK, v: ['main()', 'sum(3)', 'sum(2)', 'sum(1)', 'sum(0)'], hl: 4 } },
        { at: 4.2, stack: { title: STACK, v: ['sum(1)', 'sum(0)', 'sum(-1)', 'sum(-2)', 'sum(-3)'], hl: 4 } },
        { at: 5, stack: { title: 'Call stack: FULL', v: ['sum(-1)', 'sum(-2)', 'sum(-3)', 'sum(-4)', 'sum(-5)'], hl: 4 }, mark: { ln: 2, s: 'bad' } },
      ],
      say: 'No base case means the calls never stop, the stack overflows and the program crashes.',
      cap: [[6, 'Stack overflow!']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Two parts, {always}',
      lines: [
        ['base case', 'smallest, no call'],
        ['recursive case', 'call with smaller n'],
        ['each call', 'its own frame'],
        ['no base case', 'stack overflow'],
      ],
      say: 'A base case to stop, and a smaller call each time.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int fact(int n) {', '  if (n <= 1) return 1;', '  return n * fact(n);', '}', 'printf("%d", fact(4));'],
      bad: 3,
      options: ['  return n * fact(n - 1);', '  return fact(n - 1);'],
      answer: 0,
      why: 'fact(n) calls itself with the same n, so it never reaches the base case. n - 1 makes it smaller each time.',
      say: 'Bug hunt! This fact never stops. Find the line and fix it.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}

void down(int n) {
    if (n == 0) {
        printf("Go!\\n");
        return;
    }
    printf("%d ", n);
    down(n - 1);
}

int sum(int n) {
    if (n == 0) return 0;
    return n + sum(n - 1);
}

int main() {
    printf("fact(5) = %d\\n", fact(5));
    printf("1 + 2 + ... + 5 = %d\\n", sum(5));
    down(3);
    return 0;
}`,
  },
  more: [
    {
      code: ['int sum(int n) {', '  if (n == 0) return 0;', '  return sum(n - 1);', '}', 'printf("%d", sum(3));'],
      bad: 3,
      options: ['  return n + sum(n - 1);', '  return n + sum(n);'],
      answer: 0,
      why: 'Each call must add its own n to the answer of the smaller call. Without n, sum always returns 0.',
    },
    {
      code: ['void down(int n) {', '  if (n == 0) return;', '  printf("%d ", n);', '  down(n + 1);', '}', 'down(3);'],
      bad: 4,
      options: ['  down(n - 1);', '  down(n);'],
      answer: 0,
      why: 'n + 1 moves away from the base case 0, so the calls never stop. Make n smaller each time.',
    },
  ],
};
export default short;
