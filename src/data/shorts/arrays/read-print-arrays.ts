import type { Short } from '../types';

const A = ['4', '9', '2'];

const short: Short = {
  slug: 'read-print-arrays',
  title: 'Read and print an array',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'You type {4 9 2}. What is `a[1]`?',
      code: ['for (i = 0; i < 3; i++)', '  scanf("%d", &a[i]);'],
      options: ['4', '9', '2'],
      answer: 1,
      say: 'You type 4, 9 and 2. What goes into a of 1?',
      cap: [[4.6, 'The 2nd number → a[1]']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Beep, beep, beep, {bill}',
      pic: 'barcode',
      pic2: 'receipt',
      cards: [
        ['Each beep', 'scanf into a[i]'],
        ['Next item', 'i++'],
        ['The bill prints all', 'printf loop'],
      ],
      say: 'Each beep stores the next item. Then the bill prints them all.',
      cap: [[6.6, 'Read loop, then print loop']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'One scanf, {many boxes}',
      code: ['int a[3];', 'for (int i = 0; i < 3; i++)', '  scanf("%d", &a[i]);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: ['?', '?', '?'] }] },
        { at: 3.0, ln: 3, arr: [{ name: 'a', v: ['?', '?', '?'], ptr: { i: 0 }, hl: [0] }] },
        { at: 5.6, ln: 3, arr: [{ name: 'a', v: ['4', '?', '?'], ptr: { i: 0 }, hl: [0] }] },
        { at: 6.4, ln: 3, arr: [{ name: 'a', v: ['4', '?', '?'], ptr: { i: 1 }, hl: [1], ok: [0] }] },
        { at: 8.2, ln: 3, arr: [{ name: 'a', v: ['4', '9', '?'], ptr: { i: 1 }, hl: [1], ok: [0] }] },
        { at: 9.0, ln: 3, arr: [{ name: 'a', v: ['4', '9', '?'], ptr: { i: 2 }, hl: [2], ok: [0, 1] }] },
        { at: 10.8, ln: 3, arr: [{ name: 'a', v: A, ptr: { i: 2 }, hl: [2], ok: [0, 1] }] },
        { at: 11.8, ln: 2, arr: [{ name: 'a', v: A, ok: [0, 1, 2] }], check: ['3 < 3', false] },
      ],
      say: 'One scanf inside a loop. Round 0 fills a of 0 with 4, then a of 1 gets 9, and a of 2 gets 2.',
      cap: [
        [1.0, 'You type: 4 9 2'],
        [12.0, 'One scanf filled 3 boxes'],
      ],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Print it with {a loop} too',
      code: ['int a[3] = {4, 9, 2};', 'for (int i = 0; i < 3; i++)', '  printf("%d ", a[i]);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: A }] },
        { at: 3.4, ln: 2, arr: [{ name: 'a', v: A, ptr: { i: 0 } }] },
        { at: 6.6, ln: 3, arr: [{ name: 'a', v: A, ptr: { i: 0 }, hl: [0] }], out: '4 ' },
        { at: 7.2, ln: 3, arr: [{ name: 'a', v: A, ptr: { i: 1 }, hl: [1] }], out: '4 9 ' },
        { at: 7.8, ln: 3, arr: [{ name: 'a', v: A, ptr: { i: 2 }, hl: [2] }], out: '4 9 2 ' },
      ],
      say: 'printf cannot print a whole array, so we loop again. One box each round, 4, 9, 2.',
      cap: [[8.6, 'a[i], one box per round']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Print it {backwards}',
      code: ['int a[3] = {4, 9, 2};', 'for (int i = 2; i >= 0; i--)', '  printf("%d ", a[i]);'],
      steps: [
        { at: 0.3, ln: 2, arr: [{ name: 'a', v: A, ptr: { i: 2 } }] },
        { at: 3.6, ln: 3, arr: [{ name: 'a', v: A, ptr: { i: 2 }, hl: [2] }], out: '2 ' },
        { at: 4.4, ln: 3, arr: [{ name: 'a', v: A, ptr: { i: 1 }, hl: [1] }], out: '2 9 ' },
        { at: 5.2, ln: 3, arr: [{ name: 'a', v: A, ptr: { i: 0 }, hl: [0] }], out: '2 9 4 ' },
      ],
      say: 'Start i at the last box and count down, and the array prints backwards.',
      cap: [[6.4, 'i-- walks backwards']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'The {two loops}',
      lines: [
        ['`scanf("%d", &a[i]);`', 'read, with the &'],
        ['`printf("%d ", a[i]);`', 'print one box'],
        ['`i = 0; i < n`', 'same loop for both'],
      ],
      say: 'scanf needs the ampersand, printf does not.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['int a[3];', 'for (int i = 0; i < 3; i++)', '  scanf("%d", a[i]);'],
      bad: 3,
      options: ['  scanf("%d", &a[i]);', '  scanf("%d", &a);'],
      answer: 0,
      why: 'scanf needs the address of each box, so write &a[i], just like &x for a normal variable.',
      say: 'Bug hunt! This read loop is broken. Find the wrong line and fix it.',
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
    int a[10], n;
    printf("How many prices? ");
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }
    printf("\\nYou entered: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", a[i]);
    }
    printf("\\nBackwards: ");
    for (int i = n - 1; i >= 0; i--) {
        printf("%d ", a[i]);
    }
    printf("\\n");
    return 0;
}`,
    input: '5\n40 25 60 15 30',
  },
  more: [
    {
      code: ['int a[5];', 'for (int i = 0; i <= 5; i++)', '  scanf("%d", &a[i]);'],
      bad: 2,
      options: ['for (int i = 0; i < 5; i++)', 'for (int i = 1; i <= 5; i++)'],
      answer: 0,
      why: 'i = 5 would store a 6th number outside the 5 boxes. Stop at i < 5.',
    },
    {
      code: ['int a[10], n = 3;', '// 3 numbers were read into a', 'for (int i = 0; i < 10; i++)', '  printf("%d ", a[i]);'],
      bad: 3,
      options: ['for (int i = 0; i < n; i++)', 'for (int i = 0; i <= n; i++)'],
      answer: 0,
      why: 'Only the first n boxes were filled. The boxes after them hold garbage, so loop to n, not 10.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[3], s = 0;',
      '    for (int i = 0; i < 3; i++) {',
      '        scanf("%d", &a[i]);',
      '        s = s + a[i];',
      '    }',
      '    printf("%d\\n", s);',
      '    return 0;',
      '}',
    ],
    loopLine: 4,
    watch: ['i', 's'],
    input: '7 1 5',
    task: 'The input is 7 1 5. Fill i, s and T/F at every check.',
  },
};
export default short;
