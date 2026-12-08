import type { Short } from '../types';

const CH = ['C', 'h', 'e', 'n', 'n', 'a', 'i', '\\0'];
const C = (i: number, extra: { ok?: number[]; bad?: number[] } = {}) => ({ name: 's', v: CH, ptr: { i }, hl: [i], ...extra });

const BAN = ['b', 'a', 'n', 'y', 'a', 'n', '\\0', ''];
const W = { name: 'w', v: ['a', 'n', '\\0'] };
const B = (i: number, hl: number[], ok: number[] = [], bad: number[] = []) => [{ name: 's', v: BAN, ptr: { i }, hl, ok, bad }, W];

const DATE = ['1', '-', '2', '-', '2', '6', '\\0', ''];
const DATE2 = ['1', '/', '2', '/', '2', '6', '\\0', ''];

const short: Short = {
  slug: 'searching-strings',
  title: 'Searching in a string',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: "First `'n'` in {\"Chennai\"} is at index?",
      options: ['2', '3', '4'],
      answer: 1,
      say: 'Counting from 0, where is the first n in Chennai?',
      cap: [[4.6, 'Index 3: C h e n']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Slide your {finger}',
      pic: 'book-open',
      pic2: 'search',
      cards: [
        ['Finger on a spot', 'start at i'],
        ['Check each letter', 's[i + k] == w[k]'],
        ['All letters match', 'found!'],
        ['One mismatch', 'slide to i + 1'],
      ],
      say: 'Find a word in the newspaper: finger on each spot, check letter by letter.',
    },
    {
      kind: 'watch',
      d: 12,
      head: 'Find {one letter}',
      code: [
        'char s[8] = "Chennai";',
        'int pos = -1;',
        "for (int i = 0; s[i] != '\\0'; i++)",
        "    if (s[i] == 'n') { pos = i; break; }",
        'printf("%d", pos);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 's', v: CH }] },
        { at: 0.9, ln: 2, vars: [{ n: 'pos', t: 'int', v: '-1' }] },
        { at: 2.2, ln: 3, arr: [C(0, { bad: [0] })] },
        { at: 2.4, ln: 4 },
        { at: 2.6, arr: [C(1, { bad: [0, 1] })] },
        { at: 3, arr: [C(2, { bad: [0, 1, 2] })] },
        { at: 5, arr: [C(3, { bad: [0, 1, 2] })] },
        { at: 5.6, arr: [{ name: 's', v: CH, ptr: { i: 3 }, ok: [3], bad: [0, 1, 2] }] },
        { at: 6.4, vars: [{ n: 'pos', t: 'int', v: '3', s: 'hot' }] },
        { at: 7.8, ln: 5 },
        { at: 8.4, out: '3' },
      ],
      say: 'pos starts at minus 1. C, h, e are not n, but index 3 is, so pos is 3 and we break.',
      cap: [[9, 'break: stop at the first']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Find a {word}',
      code: [
        'char s[8] = "banyan";',
        'char w[3] = "an";',
        'int n = strlen(s), m = strlen(w);',
        'for (int i = 0; i + m <= n; i++) {',
        '    int k = 0;',
        '    while (k < m && s[i+k] == w[k]) k++;',
        '    if (k == m) printf("%d ", i);',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 's', v: BAN }, W] },
        { at: 1, ln: 3, vars: [{ n: 'n', t: 'int', v: '6' }, { n: 'm', t: 'int', v: '2' }] },
        { at: 1.8, ln: 4, vars: [], arr: B(0, [0]) },
        { at: 2.6, ln: 6, arr: B(0, [], [], [0]) },
        { at: 3.4, ln: 4, arr: B(1, [1, 2]) },
        { at: 4, ln: 6 },
        { at: 5.4, arr: B(1, [], [1, 2]) },
        { at: 6.6, ln: 7, out: '1' },
        { at: 7.4, ln: 4, arr: B(2, [2], [1, 2], [2]) },
        { at: 7.8, arr: B(3, [3], [1, 2], [3]) },
        { at: 8.2, ln: 6, arr: B(4, [4, 5], [1, 2]) },
        { at: 8.8, arr: B(4, [], [1, 2, 4, 5]) },
        { at: 9.4, ln: 7, out: '1 4' },
      ],
      say: 'Try every start where the word fits, comparing letter by letter. When k reaches m, all matched, so an is at 1 and 4.',
      cap: [[10.4, 'i + m <= n: the word fits']],
    },
    {
      kind: 'watch',
      d: 7,
      head: 'Find and {replace}',
      code: ['char d[8] = "1-2-26";', "for (int i = 0; d[i] != '\\0'; i++)", "    if (d[i] == '-') d[i] = '/';", 'printf("%s", d);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'd', v: DATE }] },
        { at: 1.4, ln: 3, arr: [{ name: 'd', v: DATE, hl: [1, 3] }] },
        { at: 3.9, arr: [{ name: 'd', v: DATE2, ok: [1, 3] }] },
        { at: 4.8, ln: 4, out: '1/2/26' },
      ],
      say: 'Found it? Change it. Every dash becomes a slash.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`pos = -1`', 'not found yet'],
        ['`break`', 'stop at the first match'],
        ['`i + m <= n`', 'the word still fits'],
        ['`k == m`', 'every letter matched'],
      ],
      say: 'pos starts at minus 1, break on a match, and the word must fit.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int pos = -1;', "for (i = 0; s[i] != '\\0'; i++)", '    if (s[i] == "n") {', '        pos = i; break;', '    }'],
      bad: 3,
      options: ["    if (s[i] == 'n') {", '    if (s[i] = "n") {'],
      answer: 0,
      why: "s[i] is one character, so compare it with 'n' in single quotes. \"n\" is a string.",
      say: 'Bug hunt! This search never finds the n. Spot the wrong line.',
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
    char s[30] = "Chennai Central";
    char ch;
    printf("Letter to find: ");
    scanf(" %c", &ch);
    int pos = -1, count = 0;
    for (int i = 0; s[i] != '\\0'; i++) {
        if (s[i] == ch) {
            if (pos == -1) pos = i;
            count++;
        }
    }
    if (pos == -1) printf("'%c' is not in %s\\n", ch, s);
    else printf("'%c' first at index %d, %d times in all\\n", ch, pos, count);
    return 0;
}`,
    input: 'n\n',
  },
  more: [
    {
      code: ['int n = strlen(s), m = strlen(w);', 'for (i = 0; i < n; i++) {', '    k = 0;', '    while (k < m && s[i+k] == w[k]) k++;'],
      bad: 2,
      options: ['for (i = 0; i + m <= n; i++) {', 'for (i = 1; i <= n; i++) {'],
      answer: 0,
      why: 'The word must fit in the text that is left, so stop when i + m passes n.',
    },
    {
      code: ['int pos = 0;', "for (i = 0; s[i] != '\\0'; i++)", '    if (s[i] == ch) { pos = i; break; }', 'if (pos == -1) printf("not found");'],
      bad: 1,
      options: ['int pos = -1;', 'int pos;'],
      answer: 0,
      why: 'pos must start at -1. 0 is a real index, so "not found" could never print.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    char s[10] = "Chennai";',
      '    int pos = -1;',
      "    for (int i = 0; s[i] != '\\0'; i++) {",
      "        if (s[i] == 'n') {",
      '            pos = i;',
      '            break;',
      '        }',
      '    }',
      '    printf("pos = %d\\n", pos);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'pos'],
    task: 'Fill i, pos and T/F at every check.',
  },
};
export default short;
