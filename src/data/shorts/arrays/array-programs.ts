import type { Short } from '../types';

const REV6 = ['int a[6] = {1, 2, 3, 4, 5, 6};', 'int i = 0, j = 5, t;', 'while (i < j) {', '  t = a[i]; a[i] = a[j]; a[j] = t;', '  i++; j--;', '}', 'for (i = 0; i < 6; i++)', '  printf("%d ", a[i]);'];

const short: Short = {
  slug: 'array-programs',
  title: 'Top 3 array programs',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Reverse {6 boxes} in place. How many swaps?',
      code: ['int a[6] = {1, 2, 3, 4, 5, 6};'],
      options: ['3', '5', '6'],
      answer: 0,
      say: 'We reverse six boxes inside the same array. How many swaps?',
      cap: [[4.6, 'Just 3. Watch why']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Reverse a {photo line}',
      pic: 'camera',
      pic2: 'users',
      cards: [
        ['Student at left end', 'i = 0'],
        ['Student at right end', 'j = 5'],
        ['Swap, step inward', 'i++, j--'],
        ['Meet in the middle', 'stop: i < j fails'],
      ],
      say: 'To reverse a photo line, the ends swap, then the next pair, until they meet.',
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Swap needs a {helper}',
      code: ['int x = 4, y = 9, t;', 't = x;', 'x = y;', 'y = t;', 'printf("%d %d", x, y);'],
      steps: [
        {
          at: 0.3,
          ln: 1,
          vars: [
            { n: 'x', t: 'int', v: '4' },
            { n: 'y', t: 'int', v: '9' },
            { n: 't', t: 'int', v: '?' },
          ],
        },
        {
          at: 4.4,
          ln: 2,
          vars: [
            { n: 'x', t: 'int', v: '4' },
            { n: 'y', t: 'int', v: '9' },
            { n: 't', t: 'int', v: '4', s: 'hot' },
          ],
        },
        {
          at: 5.4,
          ln: 3,
          vars: [
            { n: 'x', t: 'int', v: '9', s: 'hot' },
            { n: 'y', t: 'int', v: '9' },
            { n: 't', t: 'int', v: '4' },
          ],
        },
        {
          at: 6.6,
          ln: 4,
          vars: [
            { n: 'x', t: 'int', v: '9', s: 'good' },
            { n: 'y', t: 'int', v: '4', s: 'good' },
            { n: 't', t: 'int', v: '4' },
          ],
        },
        { at: 7.8, ln: 5, out: '9 4' },
      ],
      say: 'A box holds one value, so swapping needs a helper. t keeps x, x takes y, y takes t.',
    },
    {
      kind: 'watch',
      d: 15,
      head: 'Two ends, {moving in}',
      code: REV6,
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: ['1', '2', '3', '4', '5', '6'] }] },
        { at: 0.4, ln: 2, arr: [{ name: 'a', v: ['1', '2', '3', '4', '5', '6'], ptr: { i: 0 } }] },
        { at: 1.6, arr: [{ name: 'a', v: ['1', '2', '3', '4', '5', '6'], ptr: { i: 0, j: 5 } }] },
        { at: 3.0, ln: 3, check: ['0 < 5', true] },
        { at: 3.5, ln: 4, arr: [{ name: 'a', v: ['1', '2', '3', '4', '5', '6'], ptr: { i: 0, j: 5 }, hl: [0, 5] }] },
        { at: 4.3, arr: [{ name: 'a', v: ['6', '2', '3', '4', '5', '1'], ptr: { i: 0, j: 5 }, ok: [0, 5] }] },
        { at: 4.9, ln: 5, arr: [{ name: 'a', v: ['6', '2', '3', '4', '5', '1'], ptr: { i: 1, j: 4 }, ok: [0, 5] }] },
        { at: 5.6, ln: 3, check: ['1 < 4', true] },
        { at: 6.3, ln: 4, arr: [{ name: 'a', v: ['6', '2', '3', '4', '5', '1'], ptr: { i: 1, j: 4 }, hl: [1, 4], ok: [0, 5] }] },
        { at: 7.1, arr: [{ name: 'a', v: ['6', '5', '3', '4', '2', '1'], ptr: { i: 1, j: 4 }, ok: [0, 1, 4, 5] }] },
        { at: 7.6, ln: 5, arr: [{ name: 'a', v: ['6', '5', '3', '4', '2', '1'], ptr: { i: 2, j: 3 }, ok: [0, 1, 4, 5] }] },
        { at: 7.8, ln: 3, check: ['2 < 3', true] },
        { at: 8.0, ln: 4, arr: [{ name: 'a', v: ['6', '5', '3', '4', '2', '1'], ptr: { i: 2, j: 3 }, hl: [2, 3], ok: [0, 1, 4, 5] }] },
        { at: 8.6, arr: [{ name: 'a', v: ['6', '5', '4', '3', '2', '1'], ptr: { i: 2, j: 3 }, ok: [0, 1, 2, 3, 4, 5] }] },
        { at: 9.2, ln: 5, arr: [{ name: 'a', v: ['6', '5', '4', '3', '2', '1'], ptr: { i: 3, j: 2 }, ok: [0, 1, 2, 3, 4, 5] }] },
        { at: 10.3, ln: 3, check: ['3 < 2', false] },
        { at: 11.6, ln: 8, check: null },
        { at: 12.3, out: '6 5 4 3 2 1' },
      ],
      say: 'i starts at the left, j at the right. Swap 1 and 6, step in. Swap 2 and 5, then 3 and 4. Now i passes j, stop.',
      cap: [[12.8, '3 swaps for 6 boxes']],
    },
    {
      kind: 'watch',
      d: 7,
      head: 'Odd size? {Middle stays}',
      code: ['int a[5] = {1, 2, 3, 4, 5};', 'int i = 0, j = 4, t;', 'while (i < j) {', '  t = a[i]; a[i] = a[j]; a[j] = t;', '  i++; j--;', '}', 'for (i = 0; i < 5; i++)', '  printf("%d ", a[i]);'],
      steps: [
        { at: 0.2, ln: 1, arr: [{ name: 'a', v: ['1', '2', '3', '4', '5'] }] },
        { at: 0.5, ln: 2, arr: [{ name: 'a', v: ['1', '2', '3', '4', '5'], ptr: { i: 0, j: 4 } }] },
        { at: 1.0, ln: 4, arr: [{ name: 'a', v: ['5', '2', '3', '4', '1'], ptr: { i: 0, j: 4 }, ok: [0, 4] }] },
        { at: 1.8, ln: 5, arr: [{ name: 'a', v: ['5', '2', '3', '4', '1'], ptr: { i: 1, j: 3 }, ok: [0, 4] }] },
        { at: 2.3, ln: 4, arr: [{ name: 'a', v: ['5', '4', '3', '2', '1'], ptr: { i: 1, j: 3 }, ok: [0, 1, 3, 4] }] },
        { at: 2.5, ln: 3, arr: [{ name: 'a', v: ['5', '4', '3', '2', '1'], ptr: { i: 2, j: 2 }, hl: [2], ok: [0, 1, 3, 4] }] },
        { at: 4.0, ln: 8 },
        { at: 4.5, out: '5 4 3 2 1' },
      ],
      say: 'Five boxes need two swaps, and the middle box stays put.',
    },
    {
      kind: 'rule',
      d: 8,
      head: 'Top 3 {lab programs}',
      lines: [
        ['Reverse', 'swap the ends, move in'],
        ['2nd largest', 'keep `first` and `second`'],
        ['Even / odd', '`a[i] % 2 == 0` is even'],
      ],
      say: 'Reverse swaps the ends, second largest keeps two places, and even or odd uses percent 2.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int i = 0, j = 5, t;', 'while (i < 6) {', '  t = a[i]; a[i] = a[j]; a[j] = t;', '  i++; j--;', '}'],
      bad: 2,
      options: ['while (i < j) {', 'while (i <= 6) {'],
      answer: 0,
      why: 'Going all the way swaps every pair twice, so the array ends up unchanged. Stop when i meets j.',
      say: 'Bug hunt! This reverse gives back the same array. Tap the fix.',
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
    int a[6] = {12, 35, 1, 10, 34, 7};
    int n = 6, i, j, t;
    int even = 0, odd = 0;

    // 1. count even and odd
    for (i = 0; i < n; i++) {
        if (a[i] % 2 == 0) even++;
        else odd++;
    }
    printf("Even: %d, Odd: %d\\n", even, odd);

    // 2. largest and second largest
    int first = a[0], second = a[1];
    if (a[1] > a[0]) {
        first = a[1];
        second = a[0];
    }
    for (i = 2; i < n; i++) {
        if (a[i] > first) {
            second = first;
            first = a[i];
        } else if (a[i] > second && a[i] != first) {
            second = a[i];
        }
    }
    printf("Largest: %d, second: %d\\n", first, second);

    // 3. reverse in place
    i = 0;
    j = n - 1;
    while (i < j) {
        t = a[i];
        a[i] = a[j];
        a[j] = t;
        i++;
        j--;
    }
    printf("Reversed: ");
    for (i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ['int even = 0, odd = 0;', 'for (int i = 0; i < 6; i++)', '  if (a[i] / 2 == 0) even++;', '  else odd++;'],
      bad: 3,
      options: ['  if (a[i] % 2 == 0) even++;', '  if (a[i] * 2 == 0) even++;'],
      answer: 0,
      why: '/ gives the quotient. % gives the remainder, and an even number leaves remainder 0.',
    },
    {
      code: ['int a[3] = {4, 7, 9}, b[3];', 'b = a;', 'printf("%d", b[0]);'],
      bad: 2,
      options: ['for (int i = 0; i < 3; i++) b[i] = a[i];', 'b[3] = a[3];'],
      answer: 0,
      why: 'An array cannot be copied with =. Copy it box by box in a loop.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[5] = {14, 7, 20, 9, 6};',
      '    int even = 0, odd = 0;',
      '    for (int i = 0; i < 5; i++) {',
      '        if (a[i] % 2 == 0) even++;',
      '        else odd++;',
      '    }',
      '    printf("Even %d, Odd %d\\n", even, odd);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'even', 'odd'],
    task: 'Fill i, even, odd and T/F at every check.',
  },
};
export default short;
