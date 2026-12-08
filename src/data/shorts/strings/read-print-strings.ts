import type { Short } from '../types';

const short: Short = {
  slug: 'read-print-strings',
  title: 'Read and print strings',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'User types {Anu Rao}. What does `%s` store?',
      code: ['char name[20];', 'scanf("%s", name);'],
      options: ['Anu Rao', 'Anu', 'Rao'],
      answer: 1,
      say: 'The user types Anu Rao. What does percent s store?',
      cap: [[4.6, 'Only Anu! Watch why']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'An ID form, {two boxes}',
      pic: 'id-card',
      cards: [
        ['First name box', '%s: one word'],
        ['Full name box', '%[^\\n]: whole line'],
        ['Card is printed', 'printf or puts'],
      ],
      say: 'The first name box takes one word, the full name box takes the whole line.',
      cap: [[6.4, 'Pick the box you need']],
    },
    {
      kind: 'watch',
      d: 12,
      head: '`%s` stops at the {space}',
      code: ['char name[20];', 'scanf("%s", name);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'name', v: ['?', '?', '?', '?', '?', '?', '?', '?'] }] },
        {
          at: 1,
          ln: 2,
          arr: [
            { name: 'typed', v: ['A', 'n', 'u', '␣', 'R', 'a', 'o'], noIdx: true },
            { name: 'name', v: ['?', '?', '?', '?', '?', '?', '?', '?'] },
          ],
        },
        {
          at: 3,
          arr: [
            { name: 'typed', v: ['A', 'n', 'u', '␣', 'R', 'a', 'o'], noIdx: true, ok: [0, 1, 2], hl: [3] },
            { name: 'name', v: ['A', 'n', 'u', '?', '?', '?', '?', '?'], hl: [0, 1, 2] },
          ],
        },
        {
          at: 5.5,
          arr: [
            { name: 'typed', v: ['A', 'n', 'u', '␣', 'R', 'a', 'o'], noIdx: true, ok: [0, 1, 2], hl: [3] },
            { name: 'name', v: ['A', 'n', 'u', '\\0', '?', '?', '?', '?'], ok: [0, 1, 2, 3] },
          ],
        },
        {
          at: 7.3,
          arr: [
            { name: 'typed', v: ['A', 'n', 'u', '␣', 'R', 'a', 'o'], noIdx: true, ok: [0, 1, 2], bad: [4, 5, 6] },
            { name: 'name', v: ['A', 'n', 'u', '\\0', '?', '?', '?', '?'], ok: [0, 1, 2, 3] },
          ],
        },
      ],
      say: 'Anu Rao is typed. Percent s copies letters until the space, then adds backslash zero. Rao is left waiting in the input.',
      cap: [[8.4, 'Rao waits in the input']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Read the {whole line}',
      code: ['char name[20];', 'scanf(" %[^\\n]", name);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'name', v: ['?', '?', '?', '?', '?', '?', '?', '?'] }] },
        { at: 1.2, ln: 2 },
        { at: 2.8, arr: [{ name: 'name', v: ['A', 'n', 'u', '␣', 'R', 'a', 'o', '?'], hl: [0, 1, 2, 3, 4, 5, 6] }] },
        { at: 4.8, arr: [{ name: 'name', v: ['A', 'n', 'u', '␣', 'R', 'a', 'o', '\\0'], ok: [0, 1, 2, 3, 4, 5, 6, 7] }] },
      ],
      say: 'For the full name, use this pattern: read everything except Enter, so the space comes in too.',
      cap: [[5.6, 'Reads up to Enter']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Print it {two ways}',
      code: ['char name[20] = "Anu Rao";', 'printf("%s\\n", name);', 'puts(name);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'name', v: ['A', 'n', 'u', '␣', 'R', 'a', 'o', '\\0'] }] },
        { at: 0.6, ln: 2 },
        { at: 1.2, out: 'Anu Rao' },
        { at: 2.3, ln: 3 },
        { at: 3, out: 'Anu Rao\nAnu Rao' },
      ],
      say: 'Print with printf percent s, or with puts. puts adds the new line itself.',
      cap: [[4, 'puts adds \\n for you']],
    },
    {
      kind: 'rule',
      d: 8,
      head: 'Remember {this}',
      lines: [
        ['`scanf("%s", s)`', 'one word, no &'],
        ['`scanf(" %[^\\n]", s)`', 'whole line'],
        ['`fgets(s, sizeof(s), stdin)`', 'whole line, safe'],
        ['`puts(s)`', 'print + new line'],
      ],
      say: 'One word, percent s, no ampersand. Whole line, the pattern or fgets.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['char city[20];', '// user types: New Delhi', 'scanf("%s", city);', 'printf("%s", city);'],
      bad: 3,
      options: ['scanf(" %[^\\n]", city);', 'scanf("%c", city);', 'scanf("%s", &city);'],
      answer: 0,
      why: '%s stops at the space, so only New is stored. %[^\\n] reads the whole line, Delhi too.',
      say: 'Bug hunt! The user types New Delhi, but only New prints. Fix it.',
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
    char first[20], full[40];
    printf("First name: ");
    scanf("%s", first);
    printf("Full name: ");
    scanf(" %[^\\n]", full);
    printf("Hi %s!\\n", first);
    puts(full);
    return 0;
}`,
    input: 'Anu\nAnu Rao\n',
  },
  more: [
    {
      code: ['char name[20];', 'scanf("%s", &name);', 'printf("%s", name);'],
      bad: 2,
      options: ['scanf("%s", name);', 'scanf("%c", &name);'],
      answer: 0,
      why: 'An array name is already an address, so %s takes name without the &.',
    },
    {
      code: ['char name[30];', 'gets(name);', 'puts(name);'],
      bad: 2,
      options: ['fgets(name, sizeof(name), stdin);', 'scanf("%d", name);'],
      answer: 0,
      why: 'gets never checks the array size. fgets stops before it overflows.',
    },
  ],
};
export default short;
