import type { Short } from '../types';

const short: Short = {
  slug: 'insert-array',
  title: 'Insert into an array',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Insert {99} at index 2. What do we get?',
      code: ['int a[6] = {10, 20, 30, 40, 50};'],
      options: ['10 20 99 40 50', '10 20 99 30 40 50'],
      answer: 1,
      say: 'Insert 99 at index 2. What happens to 30, 40 and 50?',
      cap: [[4.6, 'They all move right']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Make room, {then insert}',
      pic: 'library',
      pic2: 'book',
      cards: [
        ['Shelf with a free slot', 'spare box at the end'],
        ['Slide from the right', 'a[i] = a[i - 1]'],
        ['New book in slot 2', 'a[pos] = value'],
        ['One more book', 'n++'],
      ],
      say: 'To fit a new book in slot 2, slide books right, starting from the last one.',
    },
    {
      kind: 'memory',
      d: 9,
      head: 'Book a {spare box}',
      rows: [
        { label: 'int a[5]', cells: 5, note: 'full, no room', vals: ['10', '20', '30', '40', '50'] },
        { label: 'int a[6]', cells: 6, note: 'n = 5 used, 1 spare', vals: ['10', '20', '30', '40', '50', '0'] },
      ],
      foot: 'n = how many boxes are in use',
      say: 'Insert needs a spare box. Book six boxes, use five, and keep n as 5.',
    },
    {
      kind: 'watch',
      d: 15,
      head: 'Shift right, {from the end}',
      code: [
        'int a[6] = {10, 20, 30, 40, 50};',
        'int n = 5, pos = 2, i;',
        'for (i = n; i > pos; i--)',
        '  a[i] = a[i - 1];',
        'a[pos] = 99;',
        'n++;',
        'for (i = 0; i < n; i++)',
        '  printf("%d ", a[i]);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: ['10', '20', '30', '40', '50', '0'] }] },
        { at: 0.8, ln: 2, vars: [{ n: 'n', t: 'int', v: '5' }] },
        { at: 1.3, ln: 3, arr: [{ name: 'a', v: ['10', '20', '30', '40', '50', '0'], ptr: { i: 5 } }] },
        { at: 2.8, ln: 4, arr: [{ name: 'a', v: ['10', '20', '30', '40', '50', '50'], ptr: { i: 5 }, hl: [5] }] },
        { at: 4.5, arr: [{ name: 'a', v: ['10', '20', '30', '40', '40', '50'], ptr: { i: 4 }, hl: [4] }] },
        { at: 6.2, arr: [{ name: 'a', v: ['10', '20', '30', '30', '40', '50'], ptr: { i: 3 }, hl: [3] }] },
        { at: 8.4, ln: 3, arr: [{ name: 'a', v: ['10', '20', '30', '30', '40', '50'], ptr: { i: 2 }, hl: [2] }] },
        { at: 9.8, ln: 5, arr: [{ name: 'a', v: ['10', '20', '99', '30', '40', '50'], ok: [2] }] },
        { at: 11.5, ln: 6, vars: [{ n: 'n', t: 'int', v: '6', s: 'hot' }] },
        { at: 12.6, ln: 8 },
        { at: 13.3, out: '10 20 99 30 40 50' },
      ],
      say: 'Start at the end. Box 5 copies 50, box 4 copies 40, box 3 copies 30. Now box 2 is free, so 99 goes in, and n becomes 6.',
    },
    {
      kind: 'watch',
      d: 7,
      head: 'Insert at 0? {All move}',
      code: [
        'int a[6] = {10, 20, 30, 40, 50};',
        'int n = 5, pos = 0, i;',
        'for (i = n; i > pos; i--)',
        '  a[i] = a[i - 1];',
        'a[pos] = 5;',
        'n++;',
        'for (i = 0; i < n; i++)',
        '  printf("%d ", a[i]);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: ['10', '20', '30', '40', '50', '0'] }] },
        { at: 1.8, ln: 4, arr: [{ name: 'a', v: ['10', '20', '30', '40', '50', '50'], ptr: { i: 5 }, hl: [5] }] },
        { at: 2.3, arr: [{ name: 'a', v: ['10', '20', '30', '40', '40', '50'], ptr: { i: 4 }, hl: [4] }] },
        { at: 2.8, arr: [{ name: 'a', v: ['10', '20', '30', '30', '40', '50'], ptr: { i: 3 }, hl: [3] }] },
        { at: 3.3, arr: [{ name: 'a', v: ['10', '20', '20', '30', '40', '50'], ptr: { i: 2 }, hl: [2] }] },
        { at: 3.8, arr: [{ name: 'a', v: ['10', '10', '20', '30', '40', '50'], ptr: { i: 1 }, hl: [1] }] },
        { at: 4.4, ln: 5, arr: [{ name: 'a', v: ['5', '10', '20', '30', '40', '50'], ok: [0] }] },
        { at: 4.9, ln: 6 },
        { at: 5.4, ln: 8 },
        { at: 5.9, out: '5 10 20 30 40 50' },
      ],
      say: 'Insert at index 0, and all five boxes must slide right first.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Insert in {3 steps}',
      lines: [
        ['`a[i] = a[i - 1]`', 'shift right, from the end'],
        ['`a[pos] = value`', 'drop it in'],
        ['`n++`', 'one more in use'],
      ],
      say: 'Shift right from the end, drop the value in, then n plus plus.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['int a[6] = {10, 20, 30, 40, 50};', 'int n = 5, pos = 2, i;', 'for (i = pos + 1; i <= n; i++)', '  a[i] = a[i - 1];', 'a[pos] = 99;'],
      bad: 3,
      options: ['for (i = n; i > pos; i--)', 'for (i = pos; i < n; i++)'],
      answer: 0,
      why: 'Going left to right copies 30 into every box after it. Start from the end, so each value moves before it is overwritten.',
      say: 'Bug hunt! After this insert, 30 fills every box on the right. Tap the fix.',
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
    int a[10] = {10, 20, 30, 40, 50};
    int n = 5, pos, value, i;
    printf("Position and value: ");
    scanf("%d %d", &pos, &value);
    if (pos < 0 || pos > n) {
        printf("Invalid position\\n");
        return 0;
    }
    for (i = n; i > pos; i--) {
        a[i] = a[i - 1];
    }
    a[pos] = value;
    n++;
    for (i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
    input: '2 99\n',
  },
  more: [
    {
      code: ['for (i = n; i > pos; i--)', '  a[i] = a[i - 1];', 'a[pos] = 99;', 'for (i = 0; i < n; i++)', '  printf("%d ", a[i]);'],
      bad: 3,
      options: ['a[pos] = 99; n++;', 'a[pos] = 99; n--;'],
      answer: 0,
      why: 'n counts the boxes in use. After an insert it must grow by 1, or the last value is never printed.',
    },
    {
      code: ['int a[5] = {10, 20, 30, 40, 50};', 'int n = 5, pos = 2, i;', 'for (i = n; i > pos; i--)', '  a[i] = a[i - 1];'],
      bad: 1,
      options: ['int a[6] = {10, 20, 30, 40, 50};', 'int a[4] = {10, 20, 30, 40, 50};'],
      answer: 0,
      why: 'The first shift writes a[5]. An array of size 5 has no a[5], so book one spare box.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[6] = {5, 15, 25, 35};',
      '    int n = 4, pos = 1, i;',
      '    for (i = n; i > pos; i--) {',
      '        a[i] = a[i - 1];',
      '    }',
      '    a[pos] = 10;',
      '    n++;',
      '    for (i = 0; i < n; i++) printf("%d ", a[i]);',
      '    printf("\\n");',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'a'],
    task: 'Fill i, a and T/F at every check.',
  },
};
export default short;
