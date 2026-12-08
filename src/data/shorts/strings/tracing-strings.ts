import type { Short } from '../types';

const S = (hl?: number[], extra: Partial<{ ptr: Record<string, number>; ok: number[]; bad: number[] }> = {}) => ({
  name: 's',
  v: ['G', 'o', 'a', '\\0', '', '', '', ''],
  ...(hl ? { hl } : {}),
  ...extra,
});

const F = (v: string[], i?: number, ok?: number[]) => ({
  name: 's',
  v,
  ...(i !== undefined ? { ptr: { i }, hl: [i] } : {}),
  ...(ok ? { ok } : {}),
});
const MY = ['m', 'y', '␣', 'f', 'i', 'l', 'e', '\\0'];
const MY2 = ['m', 'y', '_', 'f', 'i', 'l', 'e', '\\0'];

const short: Short = {
  slug: 'tracing-strings',
  title: 'Tracing a string',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'How many {stars} print?',
      code: ['char s[8] = "Goa";', "for (i = 0; s[i] != '\\0'; i++)", '    printf("*");'],
      options: ['3', '4', '8'],
      answer: 0,
      say: 'Goa sits in an array of 8. How many stars print?',
      cap: [[4.6, "3: the '\\0' stops it"]],
    },
    {
      kind: 'story',
      d: 9,
      head: 'Walk till the {guard van}',
      pic: 'train',
      cards: [
        ['Coach 1, 2, 3', 's[0], s[1], s[2]'],
        ['Checker moves on', 'i++'],
        ['Guard van at the end', "'\\0': stop"],
      ],
      say: 'The checker walks coach by coach till the guard van. The loop walks till backslash zero.',
    },
    {
      kind: 'memory',
      d: 7,
      head: '"Goa" in {8 boxes}',
      rows: [
        { label: 's', cells: 8, note: '3 letters + \\0', vals: ['G', 'o', 'a', '\\0', '', '', '', ''] },
        { label: 'loop', cells: 3, note: 'visits only these', vals: ['G', 'o', 'a'] },
      ],
      foot: "Loop till '\\0', not till 8",
      say: 'Goa uses 4 of 8 boxes, but the loop visits just 3 letters.',
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Your own {strlen}',
      code: ['char s[8] = "Goa";', 'int len = 0;', "while (s[len] != '\\0')", '    len++;', 'printf("%d", len);'],
      steps: [
        { at: 0.3, ln: 1, arr: [S()] },
        { at: 0.9, ln: 2, vars: [{ n: 'len', t: 'int', v: '0' }] },
        { at: 2, ln: 3, arr: [S([0], { ptr: { len: 0 } })] },
        { at: 3.8, ln: 4, vars: [{ n: 'len', t: 'int', v: '1', s: 'hot' }] },
        { at: 5.2, ln: 3, arr: [S([1], { ptr: { len: 1 }, ok: [0] })] },
        { at: 5.8, ln: 4, vars: [{ n: 'len', t: 'int', v: '2', s: 'hot' }] },
        { at: 6.4, ln: 3, arr: [S([2], { ptr: { len: 2 }, ok: [0, 1] })] },
        { at: 7, ln: 4, vars: [{ n: 'len', t: 'int', v: '3', s: 'hot' }] },
        { at: 7.7, ln: 3, arr: [S(undefined, { ptr: { len: 3 }, ok: [0, 1, 2], bad: [3] })] },
        { at: 9.4, ln: 5, vars: [{ n: 'len', t: 'int', v: '3', s: 'good' }] },
        { at: 10, out: '3' },
      ],
      say: 'len starts at 0. G is not the end, so len is 1. o makes 2, a makes 3, then backslash zero stops it.',
      cap: [
        [8.4, "'\\0' ends the loop"],
        [10.6, 'len = 3 = the length'],
      ],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Change {one box}',
      code: ['char s[8] = "my file";', "for (int i = 0; s[i] != '\\0'; i++)", "    if (s[i] == ' ') s[i] = '_';", 'printf("%s", s);'],
      steps: [
        { at: 0.3, ln: 1, arr: [F(MY)] },
        { at: 0.8, ln: 2, arr: [F(MY, 0)] },
        { at: 1.2, arr: [F(MY, 1)] },
        { at: 1.6, arr: [F(MY, 2)] },
        { at: 2.2, ln: 3 },
        { at: 3.6, arr: [{ name: 's', v: MY2, ptr: { i: 2 }, ok: [2] }] },
        { at: 4.4, ln: 2, arr: [F(MY2, 3, [2])] },
        { at: 4.8, arr: [F(MY2, 4, [2])] },
        { at: 5.2, arr: [F(MY2, 5, [2])] },
        { at: 5.6, arr: [F(MY2, 6, [2])] },
        { at: 6, arr: [{ name: 's', v: MY2, ptr: { i: 7 }, ok: [2], bad: [7] }] },
        { at: 6.6, ln: 4, out: 'my_file' },
      ],
      say: 'Same loop, new job. A space in s becomes an underscore, and only that box changes.',
      cap: [[7.2, 'Only box 2 changed']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'The {string loop}',
      lines: [
        ["`for (i = 0; s[i] != '\\0'; i++)`", 'visit every letter'],
        ["`s[i] != '\\0'`", 'stop at the end mark'],
        ['`i` after the loop', 'the length'],
      ],
      say: 'Start at 0, stop at backslash zero, and i ends as the length.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['char s[8] = "Hi";', 'for (i = 0; i < 8; i++)', '    printf("%c", s[i]);'],
      bad: 2,
      options: ["for (i = 0; s[i] != '\\0'; i++)", 'for (i = 0; i <= 8; i++)'],
      answer: 0,
      why: 'Only H and i are the text. Loop until the end mark, not the array size.',
      say: 'Bug hunt! This loop also prints the empty boxes after Hi. Fix it.',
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
    char s[20] = "Mysuru";
    int len = 0;
    while (s[len] != '\\0') {
        len++;
    }
    printf("%s has %d letters\\n", s, len);
    for (int i = len - 1; i >= 0; i--) {
        printf("%c", s[i]);
    }
    printf("\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ["while (s[i] != '\\0') {", '    t[i] = s[i];', '    i++;', '}', 'printf("%s", t);'],
      bad: 5,
      options: ["t[i] = '\\0'; printf(\"%s\", t);", 'printf("%c", t);'],
      answer: 0,
      why: "The loop stops before copying the '\\0', so write it into t yourself.",
    },
    {
      code: ['int c = 0;', "for (i = 0; s[i] != '\\0'; i++)", "    if (s[i] = ' ') c++;"],
      bad: 3,
      options: ["    if (s[i] == ' ') c++;", '    if (s[i] = " ") c++;'],
      answer: 0,
      why: '= stores a space in every box and is always true. Use == to compare.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    char s[8] = "Goa", t[8];',
      '    int i = 0;',
      "    while (s[i] != '\\0') {",
      '        t[i] = s[i];',
      '        i++;',
      '    }',
      "    t[i] = '\\0';",
      '    printf("Copy: %s\\n", t);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 't'],
    task: 'Fill i, t and T/F at every check.',
  },
};
export default short;
