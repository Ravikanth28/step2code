import type { Short } from '../types';

const KER = ['K', 'e', 'r', 'a', 'l', 'a', '\\0', ''];
const K = (i: number, ok: number[] = []) => ({ name: 's', v: KER, ptr: { i }, hl: [i], ok });
const KV = (c: string, v: string, hot = false) => [
  { n: 'c', t: 'char', v: `'${c}'` },
  { n: 'v', t: 'int', v, ...(hot ? { s: 'hot' as const } : {}) },
];

const BUS = ['B', 'u', 's', '␣', '2', '1', 'A', '\\0'];
const B = (i: number, ok: number[] = []) => ({ name: 's', v: BUS, ptr: { i }, hl: [i], ok });

const short: Short = {
  slug: 'string-length-counting',
  title: 'String length',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'How many {vowels} in "Kerala"?',
      options: ['2', '3', '6'],
      answer: 1,
      say: 'Kerala has six letters. How many of them are vowels?',
      cap: [[4.6, 'e, a, a: just 3']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'One pass, {many tallies}',
      pic: 'clipboard-list',
      cards: [
        ['Each ball bowled', 's[i]'],
        ['Four? Six? Dot?', 'an if test'],
        ['A tally mark', 'count++'],
        ['End of the innings', "'\\0'"],
      ],
      say: 'A scorer sees each ball once and tallies fours and sixes. We tally letters.',
    },
    {
      kind: 'memory',
      d: 9,
      head: 'Each letter, {one group}',
      rows: [
        { label: 's', cells: 7, note: '6 letters + \\0', vals: ['K', 'e', 'r', 'a', 'l', 'a', '\\0'] },
        { label: 'vowel', cells: 3, note: 'e a a → 3', vals: ['e', 'a', 'a'] },
        { label: 'consonant', cells: 3, note: 'K r l → 3', vals: ['K', 'r', 'l'] },
      ],
      foot: 'Checked once, counted once',
      say: 'Kerala is 6 letters and a backslash zero. Each letter lands in one group.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Count the {vowels}',
      code: [
        'char s[8] = "Kerala";',
        'int v = 0;',
        "for (int i = 0; s[i] != '\\0'; i++) {",
        '  char c = tolower(s[i]);',
        "  if (c=='a' || c=='e') v++;",
        "  else if (c=='i'||c=='o'||c=='u') v++;",
        '}',
        'printf("%d", v);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 's', v: KER }] },
        { at: 0.8, ln: 2, vars: [{ n: 'v', t: 'int', v: '0' }] },
        { at: 1.2, ln: 3, arr: [K(0)] },
        { at: 2.6, ln: 4, vars: KV('k', '0') },
        { at: 4.2, ln: 5 },
        { at: 4.8, ln: 6 },
        { at: 5.4, ln: 3, arr: [K(1)] },
        { at: 5.9, ln: 4, vars: KV('e', '0') },
        { at: 6.3, ln: 5 },
        { at: 6.6, vars: KV('e', '1', true), arr: [K(1, [1])] },
        { at: 6.8, ln: 4, arr: [K(2, [1])], vars: KV('r', '1') },
        { at: 7, ln: 5, arr: [K(3, [1])], vars: KV('a', '1') },
        { at: 7.1, vars: KV('a', '2', true), arr: [K(3, [1, 3])] },
        { at: 7.3, ln: 4, arr: [K(4, [1, 3])], vars: KV('l', '2') },
        { at: 7.4, ln: 5, arr: [K(5, [1, 3])], vars: KV('a', '2') },
        { at: 7.6, vars: KV('a', '3', true), arr: [K(5, [1, 3, 5])] },
        { at: 8.2, ln: 3, arr: [{ name: 's', v: KER, ptr: { i: 6 }, ok: [1, 3, 5], bad: [6] }] },
        { at: 9, ln: 8, out: '3' },
      ],
      say: 'One loop visits each letter. Make it small first, then test the five vowels. e, a and a pass, so v becomes 3.',
      cap: [[9.8, '3 vowels in Kerala']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Digits, and the {length}',
      code: [
        'char s[8] = "Bus 21A";',
        'int i, d = 0;',
        "for (i = 0; s[i] != '\\0'; i++)",
        "  if (s[i] >= '0' && s[i] <= '9') d++;",
        'printf("%d of %d", d, i);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 's', v: BUS }] },
        { at: 0.6, ln: 2, vars: [{ n: 'd', t: 'int', v: '0' }] },
        { at: 0.9, ln: 3, arr: [B(0)] },
        { at: 1.2, ln: 4, arr: [B(1)] },
        { at: 1.4, arr: [B(2)] },
        { at: 1.6, arr: [B(3)] },
        { at: 1.9, arr: [B(4)] },
        { at: 2.2, vars: [{ n: 'd', t: 'int', v: '1', s: 'hot' }], arr: [B(4, [4])] },
        { at: 2.5, arr: [B(5, [4])] },
        { at: 2.8, vars: [{ n: 'd', t: 'int', v: '2', s: 'hot' }], arr: [B(5, [4, 5])] },
        { at: 3.1, arr: [B(6, [4, 5])] },
        { at: 3.4, ln: 3, arr: [{ name: 's', v: BUS, ptr: { i: 7 }, ok: [4, 5], bad: [7] }] },
        { at: 4.6, vars: [{ n: 'd', t: 'int', v: '2' }, { n: 'i', t: 'int', v: '7', s: 'hot' }] },
        { at: 5.4, ln: 5 },
        { at: 6, out: '2 of 7' },
      ],
      say: 'A digit lies from character 0 to 9. When the loop ends, i is the length.',
      cap: [[6.6, 'i = 7 = the length']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'The counting {recipe}',
      lines: [
        ['`int count = 0;`', 'start at 0'],
        ["`s[i] != '\\0'`", 'visit every character'],
        ["`s[i] >= '0' && s[i] <= '9'`", 'a test, like digit?'],
        ['`count++`', 'when the test passes'],
      ],
      say: 'Start at 0, visit every character, test it, add one when it passes.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int v = 0;', "for (i = 0; s[i] != '\\0'; i++)", "  if (s[i] == 'a' || 'e') v++;"],
      bad: 3,
      options: ["  if (s[i] == 'a' || s[i] == 'e') v++;", "  if (s[i] == 'a' && 'e') v++;"],
      answer: 0,
      why: "'e' on its own is not zero, so the test is always true. Compare s[i] with each letter.",
      say: 'Bug hunt! This counts every letter as a vowel. Find the fix.',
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
    char s[60];
    int v = 0, c = 0, d = 0, sp = 0;
    printf("Type a line: ");
    fgets(s, sizeof(s), stdin);
    for (int i = 0; s[i] != '\\0'; i++) {
        char ch = tolower(s[i]);
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') v++;
        else if (ch >= 'a' && ch <= 'z') c++;
        else if (ch >= '0' && ch <= '9') d++;
        else if (ch == ' ') sp++;
    }
    printf("Vowels %d, consonants %d, digits %d, spaces %d\\n", v, c, d, sp);
    return 0;
}`,
    input: 'Coach S4 seat 21\n',
  },
  more: [
    {
      code: ['int d;', "for (i = 0; s[i] != '\\0'; i++)", "  if (s[i] >= '0' && s[i] <= '9') d++;"],
      bad: 1,
      options: ['int d = 0;', 'int d = 1;'],
      answer: 0,
      why: 'A counter must start at 0. Without it, d holds a garbage value.',
    },
    {
      code: ['// s is "APPLE"', 'char c = s[i];', "if (c == 'a' || c == 'e') v++;"],
      bad: 2,
      options: ['char c = tolower(s[i]);', 'char c = s[i] + 1;'],
      answer: 0,
      why: "'A' and 'a' are different characters. Make the letter small first.",
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    char s[8] = "Bus 21A";',
      '    int d = 0;',
      "    for (int i = 0; s[i] != '\\0'; i++) {",
      "        if (s[i] >= '0' && s[i] <= '9') d++;",
      '    }',
      '    printf("%d digits\\n", d);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'd'],
    task: 'Fill i, d and T/F at every check.',
  },
};
export default short;
