import type { Short } from '../types';

const E = ['?', '?', '?', '?', '?', '?', '?', '?'];

const short: Short = {
  slug: 'string-functions',
  title: 'string.h functions',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Same name twice. What does `==` say?',
      code: ['char a[10] = "Ravi";', 'char b[10] = "Ravi";', 'if (a == b) printf("same");', 'else printf("different");'],
      options: ['same', 'different'],
      answer: 1,
      say: 'Both hold Ravi. Does equals equals say same or different?',
      cap: [[4.6, '== checks addresses, not text']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'The {photocopy shop}',
      pic: 'printer',
      cards: [
        ['Count the pages', 'strlen'],
        ['Make a copy', 'strcpy'],
        ['Staple two sets', 'strcat'],
        ['Match two copies', 'strcmp'],
      ],
      say: 'Photocopy shops count, copy, staple and match. string dot h does it for text.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Copy, join, {count}',
      code: ['char a[8];', 'strcpy(a, "Bel");', 'strcat(a, "puri");', 'printf("%s %d", a, strlen(a));'],
      steps: [
        { at: 0.2, ln: 1, arr: [{ name: 'a', v: E }] },
        { at: 0.5, ln: 2 },
        { at: 1.6, arr: [{ name: 'a', v: ['B', 'e', 'l', '\\0', '?', '?', '?', '?'], hl: [0, 1, 2, 3] }] },
        { at: 4.7, ln: 3, arr: [{ name: 'a', v: ['B', 'e', 'l', '\\0', '?', '?', '?', '?'], hl: [3] }] },
        { at: 5.8, arr: [{ name: 'a', v: ['B', 'e', 'l', 'p', 'u', 'r', 'i', '\\0'], ok: [0, 1, 2], hl: [3, 4, 5, 6, 7] }] },
        { at: 9.5, ln: 4, arr: [{ name: 'a', v: ['B', 'e', 'l', 'p', 'u', 'r', 'i', '\\0'], ok: [0, 1, 2, 3, 4, 5, 6] }] },
        { at: 10.6, out: 'Belpuri 7' },
      ],
      say: 'strcpy copies Bel into a, destination first. strcat joins puri at the end, over the old backslash zero. strlen counts 7 letters.',
      cap: [[7.2, 'puri goes over the old \\0']],
    },
    {
      kind: 'memory',
      d: 8,
      head: 'Make room for {\\0}',
      rows: [
        { label: 'char a[8]', cells: 8, note: 'fits ✓', vals: ['B', 'e', 'l', 'p', 'u', 'r', 'i', '\\0'] },
        { label: 'char b[5]', cells: 5, note: 'overflow ✗', vals: ['B', 'e', 'l', 'p', 'u'] },
      ],
      foot: 'strcpy and strcat never check',
      say: 'These tools never check size, so give room for every letter plus backslash zero.',
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Compare with {strcmp}',
      code: [
        'char w[10] = "mango";',
        'if (strcmp(w, "mango") == 0)',
        '    printf("same ");',
        'if (strcmp("apple", w) < 0)',
        '    printf("apple first");',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'w', v: ['m', 'a', 'n', 'g', 'o', '\\0'] }] },
        { at: 1, ln: 2, check: ['strcmp(w, "mango") == 0', true] },
        { at: 2.4, ln: 3, out: 'same' },
        { at: 4, ln: 4, check: ['strcmp("apple", w) < 0', true] },
        { at: 7, ln: 5, out: 'same apple first' },
      ],
      say: 'strcmp gives 0 when the text is equal. Negative means the first word comes earlier, like apple before mango.',
      cap: [[8, "'a' comes before 'm'"]],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'The {big four}',
      lines: [
        ['`strlen(s)`', 'letters before \\0'],
        ['`strcpy(d, s)`', 'd = s'],
        ['`strcat(d, s)`', 'add s to the end of d'],
        ['`strcmp(a, b) == 0`', 'same text'],
      ],
      say: 'Count, copy, join, compare. The destination always comes first.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['char pass[10];', 'scanf("%s", pass);', 'if (pass == "open")', '    printf("Welcome");'],
      bad: 3,
      options: ['if (strcmp(pass, "open") == 0)', 'if (pass = "open")'],
      answer: 0,
      why: '== compares addresses, not letters. strcmp compares the text and gives 0 when it matches.',
      say: 'Bug hunt! Even the right password never gets in. Fix the check.',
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
    char snack[20];
    strcpy(snack, "Bel");
    strcat(snack, "puri");
    printf("%s has %d letters\\n", snack, strlen(snack));
    if (strcmp(snack, "Belpuri") == 0) printf("Same text!\\n");
    if (strcmp("Bhel", snack) > 0) printf("Bhel comes after %s\\n", snack);
    return 0;
}`,
  },
  more: [
    {
      code: ['char a[20] = "Hi", b[20];', 'b = a;', 'printf("%s", b);'],
      bad: 2,
      options: ['strcpy(b, a);', 'b == a;'],
      answer: 0,
      why: 'Arrays cannot be assigned with =. strcpy copies the letters one by one.',
    },
    {
      code: ['char name[20];', 'strcpy("Ravi", name);', 'printf("%s", name);'],
      bad: 2,
      options: ['strcpy(name, "Ravi");', 'strcat("Ravi", name);'],
      answer: 0,
      why: 'The destination comes first, just like name = "Ravi".',
    },
  ],
};
export default short;
