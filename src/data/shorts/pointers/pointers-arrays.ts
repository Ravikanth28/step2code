import type { Short } from '../types';

const short: Short = {
  slug: 'pointers-arrays',
  title: 'Pointers and arrays',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What does `*(p + 1)` print?',
      code: ['int run[3] = {40, 75, 90};', 'int *p = run;', 'printf("%d", *(p + 1));'],
      options: ['41', '75', '90'],
      answer: 1,
      say: 'p is at box 0. What prints, 41, 75 or 90?',
      cap: [[4.6, 'One whole box ahead']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Boxes like {train coaches}',
      pic: 'train',
      cards: [
        ['Coaches side by side', 'array in RAM'],
        ['Coach 0', 'run = &run[0]'],
        ['Next coach', 'p + 1'],
        ['All coaches same size', '4 bytes each (int)'],
      ],
      say: 'Array boxes are joined like train coaches. From coach 0, you can reach any coach.',
      cap: [[6.5, 'p + 1 = the next coach']],
    },
    {
      kind: 'memory',
      d: 10,
      head: '`p + 1` jumps {4 bytes}',
      rows: [
        { label: '0x100', cells: 4, note: 'run[0] = 40 · p' },
        { label: '0x104', cells: 4, note: 'run[1] = 75 · p + 1' },
        { label: '0x108', cells: 4, note: 'run[2] = 90 · p + 2' },
      ],
      foot: 'p + i = address + i × 4 bytes',
      say: 'An int is four bytes, so p plus 1 jumps four bytes to the next box.',
    },
    {
      kind: 'watch',
      d: 14,
      head: 'The name is an {address}',
      code: ['int run[3] = {40, 75, 90};', 'int *p = run;', 'printf("%d ", *(p + 1));', 'p++;', 'printf("%d", *(p + 1));'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'run', v: ['40', '75', '90'] }] },
        { at: 1.6, ln: 2, arr: [{ name: 'run', v: ['40', '75', '90'], ptr: { p: 0 } }] },
        { at: 4.5, ln: 3, arr: [{ name: 'run', v: ['40', '75', '90'], ptr: { p: 0, 'p+1': 1 }, hl: [1] }] },
        { at: 8, out: '75' },
        { at: 9.4, ln: 4, arr: [{ name: 'run', v: ['40', '75', '90'], ptr: { p: 1 } }] },
        { at: 10.8, ln: 5, arr: [{ name: 'run', v: ['40', '75', '90'], ptr: { p: 1, 'p+1': 2 }, hl: [2] }] },
        { at: 11.8, out: '75 90' },
      ],
      say: 'The name run is the address of box 0. Star of p plus 1 is the next box, 75. After p plus plus, it gives 90.',
      cap: [[6, 'No & needed: run = &run[0]']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Walk a {string}',
      code: ['char s[] = "GOA";', 'char *p = s;', "while (*p != '\\0') {", '  printf("%c", *p);', '  p++;', '}'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 's', v: ['G', 'O', 'A', '\\0'] }] },
        { at: 0.9, ln: 2, arr: [{ name: 's', v: ['G', 'O', 'A', '\\0'], ptr: { p: 0 } }] },
        { at: 1.6, ln: 4, out: 'G' },
        { at: 2.2, ln: 5, arr: [{ name: 's', v: ['G', 'O', 'A', '\\0'], ptr: { p: 1 } }] },
        { at: 2.8, ln: 4, out: 'GO' },
        { at: 3.4, ln: 5, arr: [{ name: 's', v: ['G', 'O', 'A', '\\0'], ptr: { p: 2 } }] },
        { at: 4, ln: 4, out: 'GOA' },
        { at: 4.6, ln: 5, arr: [{ name: 's', v: ['G', 'O', 'A', '\\0'], ptr: { p: 3 } }] },
        { at: 5.2, ln: 3, arr: [{ name: 's', v: ['G', 'O', 'A', '\\0'], ptr: { p: 3 }, hl: [3] }] },
      ],
      say: 'Strings walk the same way, one char at a time, until backslash zero.',
      cap: [[5.8, "Stop at '\\0'"]],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`run`', 'same as `&run[0]`'],
        ['`p + 1`', 'next box, not next byte'],
        ['`a[i]`', 'same as `*(a + i)`'],
      ],
      say: 'Name is first address. a of i is star of a plus i.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int run[3] = {40, 75, 90};', 'int *p = run;', 'printf("%d", *p + 2);'],
      bad: 3,
      options: ['printf("%d", *(p + 2));', 'printf("%d", &p + 2);'],
      answer: 0,
      why: '*p + 2 is 40 + 2 = 42. Move first, then look inside: *(p + 2) is 90.',
      say: 'Bug hunt! We want 90, but it prints 42. Tap the fix.',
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
    int run[3] = {40, 75, 90};
    int *p = run;
    for (int i = 0; i < 3; i++) {
        printf("run[%d] = %d, *(p + %d) = %d\\n", i, run[i], i, *(p + i));
    }

    char s[] = "GOA";
    char *c = s;
    int len = 0;
    while (*c != '\\0') {
        len++;
        c++;
    }
    printf("length of %s = %d\\n", s, len);
    return 0;
}`,
  },
  more: [
    {
      code: ['int a[3] = {1, 2, 3};', 'int *p = a;', 'for (int i = 0; i <= 3; i++)', '  printf("%d", *(p + i));'],
      bad: 3,
      options: ['for (int i = 0; i < 3; i++)', 'for (int i = 1; i <= 3; i++)'],
      answer: 0,
      why: 'The valid boxes are 0, 1 and 2. *(p + 3) reads past the end of the array.',
    },
    {
      code: ['char s[] = "GOA";', 'char *p = s;', "while (p != '\\0') {", '  printf("%c", *p);', '  p++;', '}'],
      bad: 3,
      options: ["while (*p != '\\0') {", "while (&p != '\\0') {"],
      answer: 0,
      why: "p is an address, never '\\0'. *p is the char it points to, so test *p.",
    },
  ],
};
export default short;
