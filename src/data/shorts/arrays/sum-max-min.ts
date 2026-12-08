import type { Short } from '../types';

const A = ['5', '3', '8', '7'];

const short: Short = {
  slug: 'sum-max-min',
  title: 'Sum, max and min',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Cold nights. What is {max}?',
      code: ['int t[3] = {-4, -9, -2};', 'int max = 0;', 'for (i = 0; i < 3; i++)', '  if (t[i] > max) max = t[i];'],
      options: ['-2', '0', '-9'],
      answer: 1,
      say: 'All three temperatures are below zero. What is max?',
      cap: [[4.6, '0 is not even in the array!']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Pick the {heaviest} melon',
      pic: 'scale',
      cards: [
        ['Hold the first one', 'max = a[0]'],
        ['Next one heavier?', 'a[i] > max'],
        ['Swap it into your hand', 'max = a[i]'],
      ],
      say: 'Hold the first melon, and swap whenever you find a heavier one.',
      cap: [[6.4, 'Start with a real value']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Sum: start at {0}, add all',
      code: ['int a[4] = {5, 3, 8, 7}, sum = 0;', 'for (int i = 0; i < 4; i++)', '  sum += a[i];', 'printf("%d", sum);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: A }], vars: [{ n: 'sum', t: 'int', v: '0' }] },
        { at: 3.6, ln: 3, arr: [{ name: 'a', v: A, ptr: { i: 0 }, hl: [0] }], vars: [{ n: 'sum', t: 'int', v: '5', s: 'hot' }] },
        { at: 4.3, ln: 3, arr: [{ name: 'a', v: A, ptr: { i: 1 }, hl: [1] }], vars: [{ n: 'sum', t: 'int', v: '8', s: 'hot' }] },
        { at: 5.0, ln: 3, arr: [{ name: 'a', v: A, ptr: { i: 2 }, hl: [2] }], vars: [{ n: 'sum', t: 'int', v: '16', s: 'hot' }] },
        { at: 5.7, ln: 3, arr: [{ name: 'a', v: A, ptr: { i: 3 }, hl: [3] }], vars: [{ n: 'sum', t: 'int', v: '23', s: 'hot' }] },
        { at: 6.8, ln: 4, arr: [{ name: 'a', v: A, ok: [0, 1, 2, 3] }], vars: [{ n: 'sum', t: 'int', v: '23', s: 'good' }], out: '23' },
      ],
      say: 'Sum starts at 0 and adds every box. 5, 8, 16, 23.',
      cap: [[7.4, 'sum = 0, then sum += a[i]']],
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Max: start with {a[0]}',
      code: ['int a[4] = {5, 3, 8, 7};', 'int max = a[0];', 'for (int i = 1; i < 4; i++)', '  if (a[i] > max)', '    max = a[i];', 'printf("%d", max);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: A }] },
        { at: 1.2, ln: 2, arr: [{ name: 'a', v: A, hl: [0] }], vars: [{ n: 'max', t: 'int', v: '5', s: 'hot' }] },
        { at: 3.3, ln: 4, arr: [{ name: 'a', v: A, ptr: { i: 1 }, hl: [1] }], vars: [{ n: 'max', t: 'int', v: '5' }] },
        { at: 5.2, ln: 4, arr: [{ name: 'a', v: A, ptr: { i: 2 }, hl: [2] }] },
        { at: 6.8, ln: 5, arr: [{ name: 'a', v: A, ptr: { i: 2 }, ok: [2] }], vars: [{ n: 'max', t: 'int', v: '8', s: 'hot' }] },
        { at: 8.8, ln: 4, arr: [{ name: 'a', v: A, ptr: { i: 3 }, hl: [3], ok: [2] }], vars: [{ n: 'max', t: 'int', v: '8' }] },
        { at: 10.6, ln: 6, arr: [{ name: 'a', v: A, ok: [2] }], vars: [{ n: 'max', t: 'int', v: '8', s: 'good' }], out: '8' },
      ],
      say: 'max starts as a of 0, 5. 3 is smaller. 8 is bigger, so max becomes 8. 7 is smaller. Answer, 8.',
      cap: [[12, 'Min: the same, with <']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Average: {cast} first',
      code: ['int sum = 23, n = 4;', 'printf("%d ", sum / n);', 'printf("%.2f", (float)sum / n);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'sum', t: 'int', v: '23' }, { n: 'n', t: 'int', v: '4' }] },
        { at: 2.2, ln: 2, mark: { ln: 2, s: 'bad' }, out: '5 ' },
        { at: 4.4, ln: 3, mark: { ln: 3, s: 'good' }, out: '5 5.75' },
      ],
      say: 'For the average, int division drops the decimals, so cast to float first.',
      cap: [[6.4, '(float)sum / n keeps .75']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Sum, max, {min}',
      lines: [
        ['`sum = 0;`', 'then `sum += a[i]`'],
        ['`max = a[0];`', 'then `if (a[i] > max)`'],
        ['`min = a[0];`', 'then `if (a[i] < min)`'],
        ['average', '`(float)sum / n`'],
      ],
      say: 'Sum starts at 0, but max and min start at a of 0.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int t[3] = {-4, -9, -2};', 'int max = 0;', 'for (int i = 1; i < 3; i++)', '  if (t[i] > max) max = t[i];'],
      bad: 2,
      options: ['int max = t[0];', 'int max = -1;'],
      answer: 0,
      why: '0 is not one of the temperatures, and every value is below it. Start with t[0], a real value.',
      say: 'Bug hunt! For these cold nights, max comes out 0. Fix it.',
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
    int a[6] = {58, 91, 47, 76, 83, 64};
    int sum = 0, max = a[0], min = a[0], pos = 0;
    for (int i = 0; i < 6; i++) {
        sum += a[i];
        if (a[i] > max) {
            max = a[i];
            pos = i;
        }
        if (a[i] < min)
            min = a[i];
    }
    printf("Total = %d\\n", sum);
    printf("Average = %.2f\\n", (float)sum / 6);
    printf("Topper: student %d with %d\\n", pos + 1, max);
    printf("Lowest: %d\\n", min);
    return 0;
}`,
  },
  more: [
    {
      code: ['int a[4] = {5, 3, 8, 7}, sum;', 'for (int i = 0; i < 4; i++)', '  sum += a[i];'],
      bad: 1,
      options: ['int a[4] = {5, 3, 8, 7}, sum = 0;', 'int a[4] = {5, 3, 8, 7}, sum = 1;'],
      answer: 0,
      why: 'sum starts with garbage unless you set it to 0, and += adds to that garbage.',
    },
    {
      code: ['int sum = 17, n = 3;', 'float avg = sum / n;', 'printf("%.2f", avg);'],
      bad: 2,
      options: ['float avg = (float)sum / n;', 'float avg = (float)(sum / n);'],
      answer: 0,
      why: 'sum / n is int division, so 5.67 becomes 5 before it is stored. Cast sum to float before dividing.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[5] = {4, 7, 2, 9, 5};',
      '    int max = a[0];',
      '    for (int i = 1; i < 5; i++) {',
      '        if (a[i] > max) max = a[i];',
      '    }',
      '    printf("%d\\n", max);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'max'],
    task: 'Fill i, max and T/F at every check.',
  },
};
export default short;
