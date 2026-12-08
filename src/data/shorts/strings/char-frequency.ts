import type { Short } from '../types';

const CODE = [
  'char s[8] = "cabbage";',
  'int count[26] = {0};',
  "for (int i = 0; s[i] != '\\0'; i++)",
  "  count[s[i] - 'a']++;",
  'for (int k = 0; k < 26; k++)',
  '  if (count[k] > 0)',
  "    printf(\"%c%d \", 'a' + k, count[k]);",
];
const CAB = ['c', 'a', 'b', 'b', 'a', 'g', 'e', '\\0'];
const S = (i: number) => ({ name: 's', v: CAB, ptr: { i }, hl: [i] });
const C = (v: number[], hl?: number) => ({ name: 'count  a…g', v: v.map(String), ...(hl !== undefined ? { hl: [hl] } : {}) });
const FULL = [2, 2, 1, 0, 1, 0, 1];
const K = (k: number, ok: number[]) => ({ name: 'count  a…g', v: FULL.map(String), ptr: { k }, hl: [k], ok });

const short: Short = {
  slug: 'char-frequency',
  title: 'Character frequency',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: "`'c' - 'a'` is which {box}?",
      options: ['0', '2', '99'],
      answer: 1,
      say: 'Letter c minus letter a. Which counter box number is that?',
      cap: [[4.6, "'c' - 'a' = 99 - 97 = 2"]],
    },
    {
      kind: 'story',
      d: 8,
      head: 'One slot for {each letter}',
      pic: 'mailbox',
      cards: [
        ['26 slots, A to Z', 'int count[26]'],
        ['Chitra → slot C', "'c' - 'a' = 2"],
        ['One more in the slot', 'count[2]++'],
      ],
      say: 'The hostel post rack has 26 slots. Mail for Chitra goes to slot C.',
    },
    {
      kind: 'watch',
      d: 15,
      head: 'Each letter picks its {box}',
      code: CODE,
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 's', v: CAB }] },
        { at: 0.9, ln: 2, arr: [{ name: 's', v: CAB }, C([0, 0, 0, 0, 0, 0, 0])] },
        { at: 3, ln: 3, arr: [S(0), C([0, 0, 0, 0, 0, 0, 0])] },
        { at: 3.4, ln: 4, arr: [S(0), C([0, 0, 0, 0, 0, 0, 0], 2)] },
        { at: 5.4, arr: [S(0), C([0, 0, 1, 0, 0, 0, 0], 2)] },
        { at: 6.9, arr: [S(1), C([1, 0, 1, 0, 0, 0, 0], 0)] },
        { at: 8.5, arr: [S(2), C([1, 1, 1, 0, 0, 0, 0], 1)] },
        { at: 9.5, arr: [S(3), C([1, 2, 1, 0, 0, 0, 0], 1)] },
        { at: 10, arr: [S(4), C([2, 2, 1, 0, 0, 0, 0], 0)] },
        { at: 10.5, arr: [S(5), C([2, 2, 1, 0, 0, 0, 1], 6)] },
        { at: 11, arr: [S(6), C([2, 2, 1, 0, 1, 0, 1], 4)] },
        { at: 11.6, ln: 3, arr: [{ name: 's', v: CAB, ptr: { i: 7 }, bad: [7] }, C(FULL)] },
      ],
      say: 'All 26 counters start at 0. c minus a is 2, so box 2 goes up. a goes to box 0, b to box 1, and so on.',
      cap: [[5.6, "count[2]++ for 'c'"]],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Print the {tally}',
      code: CODE,
      steps: [
        { at: 0.3, ln: 5, arr: [K(0, [])] },
        { at: 1, ln: 6 },
        { at: 1.6, ln: 7, out: 'a2' },
        { at: 2.4, ln: 5, arr: [K(1, [0])] },
        { at: 2.8, ln: 7, out: 'a2 b2' },
        { at: 3.4, ln: 5, arr: [K(2, [0, 1])] },
        { at: 3.8, ln: 7, out: 'a2 b2 c1' },
        { at: 4.2, ln: 6, arr: [K(3, [0, 1, 2])] },
        { at: 4.6, ln: 5, arr: [K(4, [0, 1, 2])] },
        { at: 5, ln: 7, out: 'a2 b2 c1 e1' },
        { at: 5.4, ln: 6, arr: [K(5, [0, 1, 2, 4])] },
        { at: 5.8, ln: 5, arr: [K(6, [0, 1, 2, 4])] },
        { at: 6.2, ln: 7, out: 'a2 b2 c1 e1 g1' },
        { at: 6.8, arr: [{ name: 'count  a…g', v: FULL.map(String), ok: [0, 1, 2, 4, 6] }] },
      ],
      say: 'Now print every box above 0. Box k is the letter a plus k.',
      cap: [[5.2, "'a' + 4 = 'e'"]],
    },
    {
      kind: 'memory',
      d: 7,
      head: 'Capitals {break it}',
      rows: [
        { label: "'c' - 'a'", cells: 1, note: 'box 2 ✓', vals: ['2'] },
        { label: "'C' - 'a'", cells: 1, note: 'no such box ✗', vals: ['-30'] },
      ],
      foot: 'Use tolower(c) first',
      say: 'Capital C minus a is minus 30, no such box. Use tolower first.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`int count[26] = {0};`', 'one box per letter'],
        ["`count[c - 'a']++`", 'the letter picks its box'],
        ["`'a' + k`", 'box number → letter'],
      ],
      say: 'c minus a picks the box, a plus k gives the letter back.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['char s[8] = "cabbage";', 'int count[26];', "for (i = 0; s[i] != '\\0'; i++)", "    count[s[i] - 'a']++;"],
      bad: 2,
      options: ['int count[26] = {0};', 'int count[25];'],
      answer: 0,
      why: 'Counters must start at 0. Without = {0}, the boxes hold garbage values.',
      say: 'Bug hunt! The counts come out as huge random numbers. Fix it.',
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
    int count[26] = {0};
    printf("Type a line: ");
    fgets(s, sizeof(s), stdin);
    for (int i = 0; s[i] != '\\0'; i++) {
        if (isalpha(s[i])) count[tolower(s[i]) - 'a']++;
    }
    for (int k = 0; k < 26; k++) {
        if (count[k] > 0) printf("%c: %d\\n", 'a' + k, count[k]);
    }
    return 0;
}`,
    input: 'Cabbage and Beans\n',
  },
  more: [
    {
      code: ['char s[8] = "Hi";', "for (i = 0; s[i] != '\\0'; i++)", "    count[s[i] - 'a']++;"],
      bad: 3,
      options: ["    count[tolower(s[i]) - 'a']++;", '    count[s[i]]++;'],
      answer: 0,
      why: "'H' - 'a' is -25, outside the array. Make each letter small first.",
    },
    {
      code: ['int k = 0;', "for (i = 0; s[i] != '\\0'; i++)", "    if (s[i] != ' ') s[k++] = s[i];", 'printf("%s", s);'],
      bad: 4,
      options: ["s[k] = '\\0'; printf(\"%s\", s);", 'printf("%s", s + k);'],
      answer: 0,
      why: "Removing spaces leaves old letters after k. Write a new '\\0' at k first.",
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    char s[8] = "abcab";',
      '    int count[3] = {0};',
      "    for (int i = 0; s[i] != '\\0'; i++) {",
      "        count[s[i] - 'a']++;",
      '    }',
      '    printf("a%d b%d c%d\\n", count[0], count[1], count[2]);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'count'],
    task: 'Fill i, count and T/F at every check.',
  },
};
export default short;
