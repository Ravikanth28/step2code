import type { Short } from '../types';

const ST = (...v: string[]) => ({ title: 'call stack', v, hl: v.length - 1 });

const short: Short = {
  slug: 'parameters-arguments',
  title: 'Parameters and arguments',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What does `pack(2, 28)` print?',
      code: ['void pack(int d, int g) {', '  printf("%d days %d GB", d, g);', '}'],
      options: ['28 days 2 GB', '2 days 28 GB'],
      answer: 1,
      say: 'A recharge pack function, called with 2 and 28. What prints?',
      cap: [[4.6, 'Matched by position!']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Fill the {recharge form}',
      pic: 'smartphone',
      cards: [
        ['Empty box: days', 'parameter int d'],
        ['You type 28', 'argument 28'],
        ['Boxes filled in order', 'matched by position'],
      ],
      say: 'A recharge form has empty boxes, the parameters, and what you fill in are arguments.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'The argument fills the {box}',
      code: ['void table(int n) {', '    printf("%d %d %d\\n", n, 2*n, 3*n);', '}', 'int main() {', '    table(7);', '    table(9);', '}'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'n', t: 'int', v: '' }] },
        { at: 3, ln: 4, stack: ST('main()'), vars: null },
        { at: 3.4, ln: 5 },
        { at: 4.6, ln: 1, stack: ST('main()', 'table(7)'), vars: [{ n: 'n', t: 'int', v: '7', s: 'hot' }] },
        { at: 5.8, ln: 2 },
        { at: 6.4, out: '7 14 21' },
        { at: 8.3, ln: 6, stack: ST('main()'), vars: null },
        { at: 8.8, ln: 1, stack: ST('main()', 'table(9)'), vars: [{ n: 'n', t: 'int', v: '9', s: 'hot' }] },
        { at: 9.6, ln: 2, out: '7 14 21\n9 18 27' },
        { at: 10.8, ln: 7, stack: ST('main()'), vars: null },
      ],
      say: 'n is the parameter, an empty box. table of 7 puts 7 in n and prints 7, 14, 21. With 9, n is 9.',
      cap: [[4.8, 'argument 7 → parameter n']],
    },
    {
      kind: 'watch',
      d: 12,
      head: 'Matched by {position}',
      code: ['void pack(int d, int g) {', '    printf("%d days %d GB\\n", d, g);', '}', 'int main() {', '    pack(28, 2);', '    pack(2, 28);', '}'],
      steps: [
        { at: 0.3, ln: 5 },
        { at: 2, ln: 1, vars: [{ n: 'd', t: 'int', v: '28', s: 'good' }, { n: 'g', t: 'int', v: '2', s: 'good' }] },
        { at: 3.2, ln: 2, out: '28 days 2 GB' },
        { at: 4.6, ln: 6, vars: null },
        { at: 5.2, ln: 1, vars: [{ n: 'd', t: 'int', v: '2', s: 'bad' }, { n: 'g', t: 'int', v: '28', s: 'bad' }] },
        { at: 6.6, ln: 2, out: '28 days 2 GB\n2 days 28 GB' },
      ],
      say: 'Two parameters, two arguments, matched by position, first to first. Swap them, and you get 2 days of 28 GB!',
      cap: [[8.4, 'Order matters']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Sums work {too}',
      code: ['void show(int x) {', '    printf("%d ", x);', '}', 'int main() {', '    int k = 4;', '    show(k + 1);', '    show(2 * k);', '}'],
      steps: [
        { at: 0.3, ln: 5, vars: [{ n: 'k', t: 'int', v: '4' }] },
        { at: 1, ln: 6 },
        { at: 3.4, ln: 2, vars: [{ n: 'x', t: 'int', v: '5', s: 'hot' }], out: '5' },
        { at: 4.8, ln: 7, vars: [{ n: 'k', t: 'int', v: '4' }] },
        { at: 5.6, ln: 2, vars: [{ n: 'x', t: 'int', v: '8', s: 'hot' }], out: '5 8' },
      ],
      say: 'An argument can be a sum, worked out first, then copied into x.',
      cap: [[3, 'k + 1 = 5 goes into x']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`void f(int a, int b)`', 'parameters: typed boxes'],
        ['`f(3, 5)`', 'arguments: the values'],
        ['by position', 'a = 3, b = 5'],
        ['count must match', '`f(3)` is an error'],
      ],
      say: 'Parameters are boxes, arguments are values, matched by position.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['void area(int w, int h) {', '    printf("%d", w * h);', '}', 'int main() {', '    area(5);', '}'],
      bad: 5,
      options: ['    area(5, 3);', '    area(int 5);'],
      answer: 0,
      why: 'area has two parameters, so the call needs two arguments.',
      say: 'Bug hunt! This call will not compile. Tap the right fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

void pack(int days, int gb) {
    printf("%d days, %d GB a day, %d GB in all\\n", days, gb, days * gb);
}

int main() {
    pack(28, 2);
    pack(56, 1);
    int extra = 7;
    pack(28 + extra, 3);
    return 0;
}`,
  },
  more: [
    {
      code: ['void area(int w, h) {', '    printf("%d", w * h);', '}'],
      bad: 1,
      options: ['void area(int w, int h) {', 'void area(int w; int h) {'],
      answer: 0,
      why: 'Every parameter needs its own type, even when the types are the same.',
    },
    {
      code: ['void table(int n) {', '    printf("%d", n * 2);', '}', 'int main() {', '    table(int 5);', '}'],
      bad: 5,
      options: ['    table(5);', '    table(n = 5);'],
      answer: 0,
      why: 'Types go in the definition only. A call just passes the value.',
    },
  ],
};
export default short;
