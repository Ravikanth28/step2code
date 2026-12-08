import type { Short } from '../types';

const RAVI = ['R', 'a', 'v', 'i', '\\0', '\\0'];
const KAVI = ['K', 'a', 'v', 'i', '\\0', '\\0'];
const GOA = ['G', 'o', 'a', '\\0', '\\0'];

const short: Short = {
  slug: 'what-is-a-string',
  title: 'What is a string?',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Which type stores the name {"Ravi"} in C?',
      options: ['string', 'char array', 'int'],
      answer: 1,
      say: 'Which type does C use to store the name Ravi?',
      cap: [[4.6, 'C has no string type']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A string is a {char array}',
      pic: 'clipboard',
      pic2: 'pen',
      cards: [
        ['One letter per box', 'one char per box'],
        ['Boxes in a row', 'char name[5]'],
        ['Blank box after name', "'\\0' marks the end"],
      ],
      say: 'On forms we write one letter per box, and the next blank box ends the name.',
    },
    {
      kind: 'memory',
      d: 11,
      head: 'One extra box for {\\0}',
      rows: [
        { label: '"Ravi"', cells: 5, note: '4 letters + \\0', vals: ['R', 'a', 'v', 'i', '\\0'] },
        { label: '"Hi"', cells: 3, note: '2 letters + \\0', vals: ['H', 'i', '\\0'] },
      ],
      foot: 'boxes needed = letters + 1',
      say: 'Each letter takes one char box. C then adds backslash zero, the end mark. So Ravi needs five boxes.',
    },
    {
      kind: 'watch',
      d: 13,
      head: '`%s` prints till {\\0}',
      code: ['char name[6] = "Ravi";', 'printf("Hi %s\\n", name);', 'printf("%c\\n", name[0]);', "name[0] = 'K';", 'printf("%s", name);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'name', v: RAVI }] },
        { at: 1.0, ln: 2, arr: [{ name: 'name', v: RAVI, hl: [0] }] },
        { at: 1.4, arr: [{ name: 'name', v: RAVI, hl: [0, 1] }] },
        { at: 1.8, arr: [{ name: 'name', v: RAVI, hl: [0, 1, 2] }] },
        { at: 2.2, arr: [{ name: 'name', v: RAVI, hl: [0, 1, 2, 3] }] },
        { at: 2.6, arr: [{ name: 'name', v: RAVI, hl: [0, 1, 2, 3], ptr: { stop: 4 } }] },
        { at: 4.1, out: 'Hi Ravi' },
        { at: 5.2, ln: 3, arr: [{ name: 'name', v: RAVI, hl: [0] }] },
        { at: 6.7, out: 'Hi Ravi\nR' },
        { at: 7.3, ln: 4, arr: [{ name: 'name', v: KAVI, hl: [0] }] },
        { at: 8.1, ln: 5, arr: [{ name: 'name', v: KAVI, hl: [0, 1, 2, 3] }] },
        { at: 8.7, out: 'Hi Ravi\nR\nKavi' },
      ],
      say: 'percent s prints letters until backslash zero, so we see Hi Ravi. name 0 is the letter R. Set it to K, and we get Kavi.',
      cap: [[10.0, 'Each box is one char']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Walk until {\\0}',
      code: ['char w[5] = "Goa";', 'int i = 0;', "while (w[i] != '\\0') {", '  printf("%c-", w[i]);', '  i++;', '}'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'w', v: GOA }] },
        { at: 0.8, ln: 2, arr: [{ name: 'w', v: GOA, ptr: { i: 0 } }] },
        { at: 1.0, ln: 3, check: ["'G' != '\\0'", true] },
        { at: 1.3, ln: 4, arr: [{ name: 'w', v: GOA, ptr: { i: 0 }, hl: [0] }], out: 'G-' },
        { at: 1.6, ln: 3, arr: [{ name: 'w', v: GOA, ptr: { i: 1 } }], check: ["'o' != '\\0'", true] },
        { at: 1.9, ln: 4, arr: [{ name: 'w', v: GOA, ptr: { i: 1 }, hl: [1] }], out: 'G-o-' },
        { at: 2.2, ln: 3, arr: [{ name: 'w', v: GOA, ptr: { i: 2 } }], check: ["'a' != '\\0'", true] },
        { at: 2.5, ln: 4, arr: [{ name: 'w', v: GOA, ptr: { i: 2 }, hl: [2] }], out: 'G-o-a-' },
        { at: 3.2, ln: 3, arr: [{ name: 'w', v: GOA, ptr: { i: 3 }, hl: [3] }], check: ["'\\0' != '\\0'", false] },
        { at: 4.6, ln: 6 },
      ],
      say: 'A loop can walk the letters too, and it stops at backslash zero.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['string', 'a `char` array'],
        ["`'\\0'`", 'end mark, added by C'],
        ['boxes', 'letters + 1'],
        ['`%s`', 'prints up to `\\0`'],
      ],
      say: 'A string is a char array ending in backslash zero. Print with percent s.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['char city[5] = "Delhi";', 'printf("%s", city);'],
      bad: 1,
      options: ['char city[6] = "Delhi";', "char city[5] = 'Delhi';"],
      answer: 0,
      why: 'Delhi has 5 letters and needs 1 more box for \\0, so 6 boxes. Without \\0, %s reads past the array.',
      say: 'Bug hunt! This prints Delhi plus some garbage. Tap the fix.',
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
    char name[10] = "Ravi";
    printf("Hello, %s!\\n", name);
    printf("First letter: %c\\n", name[0]);
    name[0] = 'K';
    printf("Changed: %s\\n", name);
    int i = 0;
    while (name[i] != '\\0') {
        printf("name[%d] = %c\\n", i, name[i]);
        i++;
    }
    printf("Stopped at the end mark in name[%d]\\n", i);
    return 0;
}`,
  },
  more: [
    {
      code: ['char s[10] = "Ravi";', 'printf("%d", s);'],
      bad: 2,
      options: ['printf("%s", s);', 'printf("%c", s);'],
      answer: 0,
      why: 'A whole string prints with %s. %d would print its address as a number.',
    },
    {
      code: ['char name[6] = "Ravi";', 'name[0] = "K";'],
      bad: 2,
      options: ["name[0] = 'K';", 'name = "K";'],
      answer: 0,
      why: 'Each box holds one char, written in single quotes. "K" is a string: K plus \\0.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    char w[8] = "Pune";',
      '    int n = 0;',
      "    while (w[n] != '\\0') {",
      '        n++;',
      '    }',
      '    printf("%d letters\\n", n);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['n'],
    task: 'Fill n and T/F at every check.',
  },
};
export default short;
