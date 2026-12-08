import type { Short } from '../types';

const M = ['72', '45', '88', '61', '93'];

const short: Short = {
  slug: 'what-is-an-array',
  title: 'What is an array?',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Which is the {last} box of `int m[5]`?',
      options: ['m[5]', 'm[4]', 'm[1]'],
      answer: 1,
      say: 'An array of 5 boxes. Which one is the last box?',
      cap: [[4.6, 'Counting starts at 0']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'One block, {numbered floors}',
      pic: 'building',
      cards: [
        ['Hostel block A', 'array name'],
        ['Floor number', 'index'],
        ['Ground floor is 0', 'first index is 0'],
        ['Students on a floor', 'value in the box'],
      ],
      say: 'One name, many floors, and the ground floor is floor 0. Arrays too.',
      cap: [[6.6, 'One name, many boxes']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'One name, {5 boxes}',
      code: ['int m[5] = {72, 45, 88, 61, 93};', 'printf("%d ", m[0]);', 'printf("%d", m[4]);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'm', v: M }] },
        { at: 4.4, ln: 2, arr: [{ name: 'm', v: M, hl: [0] }], out: '72 ' },
        { at: 7.4, ln: 3, arr: [{ name: 'm', v: M, hl: [4] }], out: '72 93' },
      ],
      say: 'One line makes five boxes called m. The first is m of 0, and the last is m of 4.',
      cap: [[9.2, '5 boxes: index 0 to 4']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'A loop visits {every box}',
      code: ['int m[5] = {72, 45, 88, 61, 93};', 'for (int i = 0; i < 5; i++)', '  printf("%d ", m[i]);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'm', v: M }] },
        { at: 2.0, ln: 2, arr: [{ name: 'm', v: M, ptr: { i: 0 } }] },
        { at: 5.8, ln: 3, arr: [{ name: 'm', v: M, ptr: { i: 0 }, hl: [0] }], out: '72 ' },
        { at: 6.6, ln: 3, arr: [{ name: 'm', v: M, ptr: { i: 1 }, hl: [1], ok: [0] }], out: '72 45 ' },
        { at: 7.4, ln: 3, arr: [{ name: 'm', v: M, ptr: { i: 2 }, hl: [2], ok: [0, 1] }], out: '72 45 88 ' },
        { at: 8.2, ln: 3, arr: [{ name: 'm', v: M, ptr: { i: 3 }, hl: [3], ok: [0, 1, 2] }], out: '72 45 88 61 ' },
        { at: 9.0, ln: 3, arr: [{ name: 'm', v: M, ptr: { i: 4 }, hl: [4], ok: [0, 1, 2, 3] }], out: '72 45 88 61 93 ' },
        { at: 10.2, ln: 2, arr: [{ name: 'm', v: M, ok: [0, 1, 2, 3, 4] }], check: ['5 < 5', false] },
      ],
      say: 'Because the index is a number, a loop can visit every box. i goes 0 to 4, and m of i prints each mark.',
      cap: [[11.2, 'm[i]: one line, every box']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Change {one box}',
      code: ['int m[5] = {72, 45, 88, 61, 93};', 'm[1] = 50;', 'printf("%d", m[1]);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'm', v: M }] },
        { at: 2.6, ln: 2, arr: [{ name: 'm', v: ['72', '50', '88', '61', '93'], hl: [1] }] },
        { at: 5.0, ln: 3, out: '50' },
      ],
      say: 'Change one box by its index. m of 1 becomes 50, the others stay.',
      cap: [[6.2, 'Only m[1] changed']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {arrays}',
      lines: [
        ['`int m[5];`', 'one name, 5 boxes'],
        ['`m[0]`', 'first box'],
        ['`m[4]`', 'last box: size − 1'],
        ['`m[i]`', 'a loop visits them all'],
      ],
      say: 'The index starts at 0, so the last box is size minus 1.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int m[5] = {72, 45, 88, 61, 93};', 'printf("Last: %d", m[5]);'],
      bad: 2,
      options: ['printf("Last: %d", m[4]);', 'printf("Last: %d", m(5));'],
      answer: 0,
      why: 'Five boxes are numbered 0 to 4. m[5] is outside the array, so C reads some other memory.',
      say: 'Bug hunt! This should print the last mark, 93. Find the wrong line.',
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
    // students on each floor of a hostel block
    int st[4] = {12, 20, 18, 9};
    printf("Ground floor (floor 0): %d\\n", st[0]);
    printf("Top floor (floor 3): %d\\n", st[3]);
    st[2] = st[2] + 2;   // two students move in
    for (int i = 0; i < 4; i++) {
        printf("Floor %d has %d students\\n", i, st[i]);
    }
    return 0;
}`,
  },
  more: [
    {
      code: ['int m[5] = {72, 45, 88, 61, 93};', 'for (int i = 1; i <= 5; i++)', '  printf("%d ", m[i]);'],
      bad: 2,
      options: ['for (int i = 0; i < 5; i++)', 'for (int i = 1; i < 5; i++)'],
      answer: 0,
      why: 'Start at 0 and stop before the size. i = 1 misses 72, and i = 5 goes outside the array.',
    },
    {
      code: ['int m[5] = {72, 45, 88, 61, 93};', 'printf("%d", m);'],
      bad: 2,
      options: ['printf("%d", m[0]);', 'printf("%d", &m);'],
      answer: 0,
      why: 'One %d prints one int. printf cannot print a whole array: print a box like m[0], or loop over all of them.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[4] = {5, 10, 15, 20};',
      '    int s = 0;',
      '    for (int i = 0; i < 4; i++) {',
      '        s = s + a[i];',
      '    }',
      '    printf("%d\\n", s);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 's'],
    task: 'Fill i, s and T/F at every check.',
  },
};
export default short;
