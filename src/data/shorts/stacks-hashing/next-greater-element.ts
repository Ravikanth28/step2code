import type { Short } from '../types';

const CODE = [
  'for (i = n - 1; i >= 0; i--) {',
  '    while (top >= 0 && st[top] <= a[i])',
  '        top--;',
  '    ans[i] = (top >= 0) ? st[top] : -1;',
  '    st[++top] = a[i];',
  '}',
];
const A = ['4', '2', '7', '3', '5'];
const rows = (i: number | null, ans: string[], ok?: number[]) => [
  i === null ? { name: 'a', v: A } : { name: 'a', v: A, ptr: { i }, hl: [i] },
  { name: 'ans', v: ans, ok },
];
const S = (v: string[], hl?: number) => ({ title: 'Stack', v, hl });

const short: Short = {
  slug: 'next-greater-element',
  title: 'Next greater element',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Next {greater} for each of `4 2 7 3 5`?',
      options: ['7 7 -1 5 -1', '7 7 -1 5 5', '2 7 3 5 -1'],
      answer: 0,
      say: 'For each number, the first bigger one on its right. Which row?',
      cap: [[4.6, 'Nothing bigger? -1']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Who blocks the {sea view}?',
      pic: 'building',
      pic2: 'waves',
      cards: [
        ['Building heights', 'array a'],
        ['First taller on right', 'next greater'],
        ['No taller one', '-1'],
        ['Tops still in view', 'the stack'],
      ],
      say: 'Buildings face the sea. For each one, find the first taller building to its right.',
      cap: [[6.4, 'The sea is on the right']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Walk from the {right}',
      code: CODE,
      steps: [
        { at: 0.2, ln: 1, arr: rows(4, ['', '', '', '', '']), stack: S([]) },
        { at: 2, ln: 2 },
        { at: 3.4, ln: 4, arr: rows(4, ['', '', '', '', '-1']) },
        { at: 4.8, ln: 5, stack: S(['5'], 0) },
        { at: 7.9, ln: 1, arr: rows(3, ['', '', '', '', '-1']) },
        { at: 8.6, ln: 2 },
        { at: 9.6, ln: 4, arr: rows(3, ['', '', '', '5', '-1']) },
        { at: 10.6, ln: 5, stack: S(['5', '3'], 1) },
      ],
      say: 'From the right: 5 has nothing after it, so minus 1, then 5 waits on the stack. 3 reads the top: 5.',
      cap: [[5.6, 'Empty stack → -1']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Pop the {smaller} ones',
      code: CODE,
      steps: [
        { at: 0.2, ln: 1, arr: rows(2, ['', '', '', '5', '-1']), stack: S(['5', '3']) },
        { at: 0.8, ln: 2 },
        { at: 1.3, ln: 3, stack: S(['5'], 0) },
        { at: 2.2, ln: 3, stack: S([]) },
        { at: 6.6, ln: 4, arr: rows(2, ['', '', '-1', '5', '-1']) },
        { at: 7.6, ln: 5, stack: S(['7'], 0) },
      ],
      say: '7 pops the smaller 3 and 5: it hides them from everyone on its left. So 7 gets minus 1.',
      cap: [[3.4, 'Smaller = never an answer']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'One pass, {all done}',
      code: CODE,
      steps: [
        { at: 0.2, ln: 1, arr: rows(1, ['', '', '-1', '5', '-1']), stack: S(['7']) },
        { at: 0.8, ln: 4, arr: rows(1, ['', '7', '-1', '5', '-1']) },
        { at: 1.4, ln: 5, stack: S(['7', '2'], 1) },
        { at: 2, ln: 1, arr: rows(0, ['', '7', '-1', '5', '-1']) },
        { at: 2.6, ln: 3, stack: S(['7'], 0) },
        { at: 3.8, ln: 4, arr: rows(0, ['7', '7', '-1', '5', '-1']) },
        { at: 4.6, ln: 5, stack: S(['7', '4'], 1) },
        { at: 5.6, ln: null, arr: rows(null, ['7', '7', '-1', '5', '-1'], [0, 1, 2, 3, 4]) },
      ],
      say: '2 reads 7. 4 pops the 2, then reads 7. One pass, done!',
      cap: [[6.2, '7 7 -1 5 -1']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Pop, read, {push}',
      lines: [
        ['`i` from `n - 1` to 0', 'walk from the right'],
        ['`st[top] <= a[i]`', 'pop it: useless now'],
        ['`st[top]`', 'the answer, or -1'],
        ['`st[++top] = a[i]`', 'push yourself'],
      ],
      say: 'Walk from the right. Pop the smaller ones, read the top, push yourself.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['for (i = 0; i < n; i++) {', '    while (top >= 0 && st[top] <= a[i])', '        top--;', '    ans[i] = (top >= 0) ? st[top] : -1;', '    st[++top] = a[i];', '}'],
      bad: 1,
      options: ['for (i = n - 1; i >= 0; i--) {', 'for (i = 1; i <= n; i++) {'],
      answer: 0,
      why: 'The answer comes from the RIGHT side, so the stack must hold the numbers on the right: walk from n - 1 down to 0.',
      say: 'Bug hunt! This finds the bigger number on the left. Tap the fix.',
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
    int a[] = {4, 2, 7, 3, 5};
    int n = 5;
    int ans[5];
    int st[5];          // the stack of candidates
    int top = -1;
    for (int i = n - 1; i >= 0; i--) {                  // right to left
        while (top >= 0 && st[top] <= a[i]) top--;      // pop the useless ones
        ans[i] = (top >= 0) ? st[top] : -1;             // the top is the answer
        st[++top] = a[i];                               // a[i] is a candidate now
    }
    for (int i = 0; i < n; i++) printf("next greater of %d is %d\\n", a[i], ans[i]);
    return 0;
}`,
  },
  more: [
    {
      code: ['while (top >= 0 && st[top] < a[i])', '    top--;'],
      bad: 1,
      options: ['while (top >= 0 && st[top] <= a[i])', 'while (top > 0 && st[top] < a[i])'],
      answer: 0,
      why: 'An equal number is not greater, so pop it too: use <=. In 5 5 6, the first 5 must get 6, not 5.',
    },
    {
      code: ['int top = -1;', 'for (i = n - 1; i >= 0; i--) {', '    while (top >= 0 && st[top] <= a[i])', '        top--;', '    ans[i] = (top >= 0) ? st[top] : -1;', '    st[top++] = a[i];', '}'],
      bad: 6,
      options: ['    st[++top] = a[i];', '    st[top] = a[i];'],
      answer: 0,
      why: 'top starts at -1 and must point at the top item. Move up first, then store: st[++top].',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[5] = {4, 2, 7, 3, 5};',
      '    int ans[5];',
      '    int st[5];',
      '    int top = -1;',
      '    for (int i = 4; i >= 0; i--) {',
      '        while (top >= 0 && st[top] <= a[i]) top--;',
      '        ans[i] = (top >= 0) ? st[top] : -1;',
      '        st[++top] = a[i];',
      '    }',
      '    for (int i = 0; i < 5; i++) printf("%d ", ans[i]);',
      '    printf("\\n");',
      '    return 0;',
      '}',
    ],
    loopLine: 7,
    watch: ['i', 'top'],
    task: 'Fill i, top and T/F at every check.',
  },
};
export default short;
