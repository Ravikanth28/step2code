import type { Short } from '../types';

const S = ['H', 'i', '␣', '5', '\\0', '\\0', '\\0', '\\0'];
const CUT = ['H', 'i', '\\0', '5', '\\0', '\\0', '\\0', '\\0'];

const short: Short = {
  slug: 'strings-in-memory',
  title: 'Strings in memory',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What number does C store for {\\0}?',
      options: ['0', '48', '92'],
      answer: 0,
      say: 'The end mark backslash zero is saved as a number. Which one?',
      cap: [[4.6, "Plain 0, not '0' (48)"]],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Every train has an {end mark}',
      pic: 'train',
      cards: [
        ['Coaches in a line', 'chars in a row'],
        ['X board, last coach', "'\\0' at the end"],
        ['Staff look for the X', '%s stops at \\0'],
      ],
      say: 'The last coach carries an X board, so staff know the train ends there.',
    },
    {
      kind: 'memory',
      d: 12,
      head: 'Letters are {numbers}',
      rows: [
        { label: 'you see', cells: 5, note: '"Hi 5"', vals: ['H', 'i', '␣', '5', '\\0'] },
        { label: 'RAM keeps', cells: 5, note: '1 byte each', vals: ['72', '105', '32', '53', '0'] },
      ],
      foot: "'\\0' is the byte 0, but '0' is 48",
      say: 'RAM keeps only numbers. H is 72, a space is 32, the digit 5 is 53, and the end mark is 0.',
    },
    {
      kind: 'watch',
      d: 12,
      head: '`sizeof` vs `strlen`',
      code: ['char s[8] = "Hi 5";', 'printf("%d ", sizeof(s));', 'printf("%d", strlen(s));'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 's', v: S }] },
        { at: 1.6, ln: 2, arr: [{ name: 's', v: S, hl: [0, 1, 2, 3, 4, 5, 6, 7] }] },
        { at: 2.7, out: '8 ' },
        { at: 4.0, ln: 3, arr: [{ name: 's', v: S, hl: [0] }] },
        { at: 4.5, arr: [{ name: 's', v: S, hl: [0, 1] }] },
        { at: 5.0, arr: [{ name: 's', v: S, hl: [0, 1, 2] }] },
        { at: 5.5, arr: [{ name: 's', v: S, hl: [0, 1, 2, 3] }] },
        { at: 6.5, arr: [{ name: 's', v: S, hl: [0, 1, 2, 3], ptr: { stop: 4 } }] },
        { at: 8.1, out: '8 4' },
        { at: 9.0, arr: [{ name: 's', v: S, ok: [4, 5, 6, 7] }] },
      ],
      say: 's books 8 boxes, so sizeof says 8. strlen counts the characters before backslash zero, so it says 4.',
      cap: [[9.4, 'Booked 8, used 4 + \\0']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'A {\\0} in the middle cuts it',
      code: ['char s[8] = "Hi 5";', "s[2] = '\\0';", 'printf("%s", s);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 's', v: S }] },
        { at: 1.7, ln: 2, arr: [{ name: 's', v: CUT, hl: [2] }] },
        { at: 3.2, ln: 3, arr: [{ name: 's', v: CUT, hl: [0, 1], ptr: { stop: 2 } }] },
        { at: 5.6, out: 'Hi' },
        { at: 6.2, arr: [{ name: 's', v: CUT, hl: [0, 1], bad: [3], ptr: { stop: 2 } }] },
      ],
      say: 'Put backslash zero in box 2, and percent s stops there. It prints just Hi.',
      cap: [[6.4, "'5' is still in box 3"]],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ["`'\\0'`", 'the byte 0: end mark'],
        ["`'0'`", 'the digit, byte 48'],
        ['`sizeof(s)`', 'boxes booked'],
        ['`strlen(s)`', 'chars before `\\0`'],
      ],
      say: 'The end mark is byte 0, sizeof counts boxes, strlen counts characters.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ["char s[3] = {'B', 'u', 's'};", 'printf("%s", s);'],
      bad: 1,
      options: ["char s[4] = {'B', 'u', 's', '\\0'};", "char s[4] = {'B', 'u', 's', '0'};"],
      answer: 0,
      why: "With no '\\0', %s keeps reading past the array. '0' is the digit 48, not the end mark.",
      say: 'Bug hunt! This prints Bus followed by garbage. Tap the fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>
#include <string.h>

int main() {
    char s[8] = "Hi 5";
    for (int i = 0; i < 5; i++) {
        printf("s[%d] = %3d\\n", i, s[i]);
    }
    printf("sizeof = %d, strlen = %d\\n", sizeof(s), strlen(s));
    s[2] = '\\0';
    printf("After the cut: %s (%d letters)\\n", s, strlen(s));
    return 0;
}`,
  },
  more: [
    {
      code: ['char s[20] = "Pune";', 'for (i = 0; i < sizeof(s); i++)', '  printf("%c", s[i]);'],
      bad: 2,
      options: ["for (i = 0; s[i] != '\\0'; i++)", 'for (i = 0; i <= sizeof(s); i++)'],
      answer: 0,
      why: "sizeof counts all 20 booked boxes. Stop at '\\0' to print only the letters.",
    },
    {
      code: ['int n = 0;', "while (s[n] != '0')", '  n++;'],
      bad: 2,
      options: ["while (s[n] != '\\0')", "while (s[n] != 'O')"],
      answer: 0,
      why: "'0' is the digit zero (48). The end mark is '\\0', the byte 0.",
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    char s[4] = "Ok!";',
      '    int c = 0;',
      '    for (int i = 0; i < 4; i++) {',
      '        c = s[i];',
      '        printf("%d ", c);',
      '    }',
      '    printf("\\n");',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'c'],
    task: 'Fill i, c and T/F at every check.',
  },
};
export default short;
