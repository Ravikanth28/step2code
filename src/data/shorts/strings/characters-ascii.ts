import type { Short } from '../types';

const short: Short = {
  slug: 'characters-ascii',
  title: 'Characters and ASCII',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What does this {print}?',
      code: ["char c = 'A';", 'printf("%d", c);'],
      options: ['A', '65', '1'],
      answer: 1,
      say: 'We print the letter A with percent d. What shows up?',
      cap: [[4.6, 'A is stored as 65']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Every letter has a {number}',
      pic: 'mail',
      cards: [
        ['Town name', "'A'"],
        ['Its PIN code', '65'],
        ['One code book for all', 'ASCII'],
      ],
      say: "Like a town's PIN code, every character has a number, and C stores the number.",
    },
    {
      kind: 'memory',
      d: 11,
      head: 'The {ASCII} table',
      rows: [
        { label: "'A'", cells: 1, note: 'capital A', vals: ['65'] },
        { label: "'B'", cells: 1, note: 'the next one', vals: ['66'] },
        { label: "'a'", cells: 1, note: '65 + 32', vals: ['97'] },
        { label: "'0'", cells: 1, note: 'the digit, not 0', vals: ['48'] },
      ],
      foot: 'A char box holds a number',
      say: 'Capital A is 65, B is 66. Small a is 97, 32 more. Digit zero is 48.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Maths with {letters}',
      code: ["char c = 'A';", 'printf("%c ", c + 2);', 'printf("%c ", c + 32);', "char d = '7';", "printf(\"%d\", d - '0');"],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'c', t: 'char', v: '65' }] },
        { at: 2.4, ln: 2 },
        { at: 4.3, out: 'C' },
        { at: 4.9, ln: 3 },
        { at: 6.3, out: 'C a' },
        { at: 6.7, ln: 4, vars: [{ n: 'c', t: 'char', v: '65' }, { n: 'd', t: 'char', v: '55' }] },
        { at: 7.4, ln: 5, vars: [{ n: 'c', t: 'char', v: '65' }, { n: 'd', t: 'char', v: '55', s: 'hot' }] },
        { at: 9.3, out: 'C a 7' },
      ],
      say: 'c holds 65. Plus 2 is 67, that is C, plus 32 gives small a. Character 7 minus character 0 is the number 7.',
      cap: [
        [3.4, "65 + 2 = 67 = 'C'"],
        [9.8, "'7' - '0' = 55 - 48 = 7"],
      ],
    },
    {
      kind: 'watch',
      d: 8,
      head: '{ctype.h} helps',
      code: ["char g = 'm';", 'if (islower(g)) g = toupper(g);', 'printf("%c", g);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'g', t: 'char', v: "'m'" }] },
        { at: 1.6, ln: 2, check: ['islower(g)', true] },
        { at: 2.9, vars: [{ n: 'g', t: 'char', v: "'M'", s: 'hot' }] },
        { at: 4.2, ln: 3, check: null },
        { at: 4.8, out: 'M' },
      ],
      say: 'Or use ctype dot h: islower checks, toupper changes, and g becomes capital M.',
      cap: [[5.6, 'Needs #include <ctype.h>']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Letters are {numbers}',
      lines: [
        ["`'A'` 65, `'a'` 97", 'small = capital + 32'],
        ["`c - '0'`", 'digit char → number'],
        ['`isdigit` `toupper`', 'from ctype.h'],
      ],
      say: 'A is 65, a is 97, and digit minus character 0 is its value.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ["char d = '8';", 'int n = d + 2;   // want 10', 'printf("%d", n);'],
      bad: 2,
      options: ["int n = (d - '0') + 2;", "int n = d + '2';"],
      answer: 0,
      why: "'8' is stored as 56, so d + 2 is 58. Subtract '0' first to get 8.",
      say: 'Bug hunt! We want 10, but it prints 58. Find the fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>
#include <ctype.h>

int main() {
    char c = 'A';
    printf("%c is %d\\n", c, c);
    printf("%c + 2 = %c\\n", c, c + 2);
    printf("small of %c is %c\\n", c, c + 32);
    char d = '7';
    printf("'%c' - '0' = %d\\n", d, d - '0');
    char g = 'm';
    if (islower(g)) printf("%c in capitals: %c\\n", g, toupper(g));
    return 0;
}`,
  },
  more: [
    {
      code: ["char c = 'k';", "if (c >= 'a' || c <= 'z')", '    printf("small letter");'],
      bad: 2,
      options: ["if (c >= 'a' && c <= 'z')", 'if (c >= "a" || c <= "z")'],
      answer: 0,
      why: 'A range needs both checks to be true, so use &&. With || every character passes.',
    },
    {
      code: ["char c = 'Q';", 'c = c + 32;   // want small q', 'printf("%c", toupper(c));'],
      bad: 3,
      options: ['printf("%c", c);', 'printf("%d", toupper(c));'],
      answer: 0,
      why: "c already holds 'q'. toupper turns it back into 'Q', so just print c.",
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      "    for (char c = 'P'; c <= 'T'; c++) {",
      '        printf("%c = %d\\n", c, c);',
      '    }',
      '    return 0;',
      '}',
    ],
    loopLine: 3,
    watch: ['c'],
    task: 'Fill c (as a number) and T/F at every check.',
  },
};
export default short;
