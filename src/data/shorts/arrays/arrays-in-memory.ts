import type { Short } from '../types';

const A = ['10', '20', '30', '40', '50'];

const short: Short = {
  slug: 'arrays-in-memory',
  title: 'Arrays in memory',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: '`a` starts at {1000}. Where is `a[3]`?',
      options: ['1003', '1012', '1004'],
      answer: 1,
      say: 'Each int takes 4 bytes. Where does a of 3 live?',
      cap: [[4.6, '1000 + 3 × 4 = 1012']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Coaches with {no gaps}',
      pic: 'train',
      cards: [
        ['Coach 0 is first', 'a[0]'],
        ['Equal length', '4 bytes each'],
        ['No gaps between', 'side by side'],
        ['Coach 3 starts at', '3 lengths from start'],
      ],
      say: 'Equal coaches, no gaps. Coach 3 starts three lengths from the front.',
      cap: [[6.6, 'Count lengths, not coaches']],
    },
    {
      kind: 'memory',
      d: 10,
      head: '`int a[4]` in {RAM}',
      rows: [
        { label: 'a[0]', cells: 4, note: 'at 1000' },
        { label: 'a[1]', cells: 4, note: 'at 1004' },
        { label: 'a[2]', cells: 4, note: 'at 1008' },
        { label: 'a[3]', cells: 4, note: 'at 1012' },
      ],
      foot: 'address = start + index × 4',
      say: 'Each int box takes 4 bytes, right after the one before, so a of 3 starts at 1012.',
    },
    {
      kind: 'watch',
      d: 12,
      head: 'Index = {distance}',
      code: ['int start = 1000;', 'for (int i = 0; i < 4; i++)', '  printf("%d ", start + i * 4);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'start', t: 'int', v: '1000' }] },
        { at: 1.4, ln: 3, vars: [{ n: 'start', t: 'int', v: '1000' }, { n: 'i', t: 'int', v: '0', s: 'hot' }], out: '1000 ' },
        { at: 3.0, ln: 3, vars: [{ n: 'start', t: 'int', v: '1000' }, { n: 'i', t: 'int', v: '1', s: 'hot' }], out: '1000 1004 ' },
        { at: 5.8, ln: 3, vars: [{ n: 'start', t: 'int', v: '1000' }, { n: 'i', t: 'int', v: '2', s: 'hot' }], out: '1000 1004 1008 ' },
        { at: 8.4, ln: 3, vars: [{ n: 'start', t: 'int', v: '1000' }, { n: 'i', t: 'int', v: '3', s: 'hot' }], out: '1000 1004 1008 1012 ' },
      ],
      say: 'The index is the distance from the start. C finds a of i with start plus i times 4, in one step.',
      cap: [[10, 'a[i] at start + i × 4']],
    },
    {
      kind: 'watch',
      d: 10,
      head: '`sizeof` counts {bytes}',
      code: ['int a[5] = {10, 20, 30, 40, 50};', 'printf("%d ", sizeof(a));', 'printf("%d", sizeof(a) / sizeof(a[0]));'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: A }] },
        { at: 2.2, ln: 2, arr: [{ name: 'a', v: A, hl: [0, 1, 2, 3, 4] }], out: '20 ' },
        { at: 6.6, ln: 3, arr: [{ name: 'a', v: A, hl: [0] }], out: '20 5' },
      ],
      say: 'sizeof gives bytes, 5 times 4 is 20. Divide by one box, and you get 5.',
      cap: [[8.6, 'bytes ÷ box size = count']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {memory}',
      lines: [
        ['side by side', 'no gaps between boxes'],
        ['`a[i]`', 'at start + i × size'],
        ['`sizeof(a)`', 'bytes, not boxes'],
        ['`sizeof(a) / sizeof(a[0])`', 'number of boxes'],
      ],
      say: 'Boxes sit side by side. Address is start plus i times size.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int a[5] = {1, 2, 3, 4, 5};', 'int n = sizeof(a);', 'for (int i = 0; i < n; i++)', '  printf("%d ", a[i]);'],
      bad: 2,
      options: ['int n = sizeof(a) / sizeof(a[0]);', 'int n = sizeof(a[0]);'],
      answer: 0,
      why: 'sizeof(a) is 20 bytes, not 5 boxes. Divide by the size of one box to get the count.',
      say: 'Bug hunt! This prints 5 numbers, then garbage. Find the wrong line.',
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
    int a[5] = {10, 20, 30, 40, 50};
    int n = sizeof(a) / sizeof(a[0]);
    printf("One int: %d bytes\\n", sizeof(int));
    printf("Whole array: %d bytes\\n", sizeof(a));
    printf("Number of boxes: %d\\n", n);
    printf("If a starts at 1000:\\n");
    for (int i = 0; i < n; i++) {
        printf("a[%d] = %d lives at %d\\n", i, a[i], 1000 + i * 4);
    }
    return 0;
}`,
  },
  more: [
    {
      code: ['int a[5];', 'a[5] = 99;', 'printf("%d", a[4]);'],
      bad: 2,
      options: ['a[4] = 99;', 'a(5) = 99;'],
      answer: 0,
      why: 'The last box is a[4]. a[5] is the memory just after the array, and it may belong to another variable.',
    },
    {
      code: ['double d[3] = {1.5, 2.5, 3.5};', 'printf("%d", sizeof(d) / 4);'],
      bad: 2,
      options: ['printf("%d", sizeof(d) / sizeof(d[0]));', 'printf("%d", sizeof(d) / 3);'],
      answer: 0,
      why: 'We want 3 boxes, but a double takes 8 bytes, not 4, so this prints 6. sizeof(d[0]) works for every type.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int start = 2000, addr = 0;',
      '    for (int i = 0; i < 4; i++) {',
      '        addr = start + i * 4;',
      '    }',
      '    printf("%d\\n", addr);',
      '    return 0;',
      '}',
    ],
    loopLine: 4,
    watch: ['i', 'addr'],
    task: 'Fill i, addr and T/F at every check.',
  },
};
export default short;
