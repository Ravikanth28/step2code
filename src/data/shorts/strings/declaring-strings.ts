import type { Short } from '../types';

const GARBAGE = ['?', '?', '?', '?', '?', '?', '?', '?'];
const GOA = ['G', 'o', 'a', '\\0', '?', '?', '?', '?'];
const DELHI = ['D', 'e', 'l', 'h', 'i', '\\0', '?', '?'];

const short: Short = {
  slug: 'declaring-strings',
  title: 'Declaring strings',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: '`char s[] = "Ooty";` How many boxes?',
      options: ['4', '5', '10'],
      answer: 1,
      say: 'Empty brackets with the word Ooty. How many boxes does C book?',
      cap: [[4.6, '4 letters + \\0']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Ways to {book the boxes}',
      pic: 'ticket',
      pic2: 'users',
      cards: [
        ['Book 10 seats', 'char a[10] = "Hi"'],
        ['Let them count heads', 'char b[] = "Hi"'],
        ['Book now, fill later', 'char d[10];'],
      ],
      say: 'Like booking seats, you can book a fixed number, or let C count the letters.',
    },
    {
      kind: 'memory',
      d: 11,
      head: 'Three ways to {declare}',
      rows: [
        { label: 'a[6] = "Hi"', cells: 6, note: 'size given, rest 0', vals: ['H', 'i', '\\0', '\\0', '\\0', '\\0'] },
        { label: 'b[] = "Hi"', cells: 3, note: 'C books 2 + 1', vals: ['H', 'i', '\\0'] },
        { label: 'c[3] = {…}', cells: 3, note: "you add the '\\0'", vals: ['H', 'i', '\\0'] },
      ],
      foot: "c[3] = {'H', 'i', '\\0'};",
      say: 'With a size, extra boxes get zero, empty brackets book letters plus one, and with a list you add backslash zero yourself.',
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Empty brackets: {C counts}',
      code: ['char s[] = "Ooty";', 'printf("%d", sizeof(s));'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 's', v: ['O', 'o', 't', 'y'] }] },
        { at: 2.1, arr: [{ name: 's', v: ['O', 'o', 't', 'y'], hl: [0, 1, 2, 3] }] },
        { at: 3.3, arr: [{ name: 's', v: ['O', 'o', 't', 'y', '\\0'], ok: [4] }] },
        { at: 4.6, ln: 2, arr: [{ name: 's', v: ['O', 'o', 't', 'y', '\\0'], hl: [0, 1, 2, 3, 4] }] },
        { at: 5.6, out: '5' },
      ],
      say: 'Empty brackets let C count: four letters plus backslash zero, so sizeof gives 5.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Fill later with {strcpy}',
      code: ['char city[8];', 'strcpy(city, "Goa");', 'printf("%s, ", city);', 'strcpy(city, "Delhi");', 'printf("%s", city);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'city', v: GARBAGE }] },
        { at: 3.1, ln: 2 },
        { at: 4.6, arr: [{ name: 'city', v: GOA, hl: [0, 1, 2, 3] }] },
        { at: 6.4, ln: 3, arr: [{ name: 'city', v: GOA }] },
        { at: 6.8, out: 'Goa, ' },
        { at: 8.1, ln: 4 },
        { at: 9.6, arr: [{ name: 'city', v: DELHI, hl: [0, 1, 2, 3, 4, 5] }] },
        { at: 10.4, ln: 5, arr: [{ name: 'city', v: DELHI, bad: [6, 7] }] },
        { at: 11.0, out: 'Goa, Delhi' },
      ],
      say: 'city books eight boxes of garbage. strcpy copies Goa and adds backslash zero. Later, strcpy puts in Delhi.',
      cap: [[10.6, 'Boxes after \\0 are ignored']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`char s[10] = "Hi";`', 'fixed size, rest 0'],
        ['`char s[] = "Hi";`', 'C counts: letters + 1'],
        ['`strcpy(s, "Bye");`', 'fill or change later'],
      ],
      say: 'Text with equals works only at creation. Later, use strcpy.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['char s[10];', 's = "Bye";', 'printf("%s", s);'],
      bad: 2,
      options: ['strcpy(s, "Bye");', "s = 'Bye';"],
      answer: 0,
      why: 'An array name cannot be assigned. = "text" works only when the array is created; later, use strcpy.',
      say: 'Bug hunt! The compiler rejects one line here. Tap the fix.',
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
    char a[10] = "Hi";
    char b[] = "Hi";
    char c[3] = {'H', 'i', '\\0'};
    char d[10];
    strcpy(d, "Ooty");
    printf("%s %s %s %s\\n", a, b, c, d);
    printf("sizes: %d %d %d %d\\n", sizeof(a), sizeof(b), sizeof(c), sizeof(d));
    strcpy(d, "Delhi");
    printf("d is now %s\\n", d);
    return 0;
}`,
  },
  more: [
    {
      code: ["char s[2] = {'H', 'i'};", 'printf("%s", s);'],
      bad: 1,
      options: ["char s[3] = {'H', 'i', '\\0'};", "char s[2] = {'H', 'i', '0'};"],
      answer: 0,
      why: "A list needs a box for '\\0' too: 2 letters need 3 boxes, and you write the '\\0' yourself.",
    },
    {
      code: ['char s[];', 'strcpy(s, "Hi");'],
      bad: 1,
      options: ['char s[10];', 'char s;'],
      answer: 0,
      why: 'Empty brackets work only with starting text for C to count. Otherwise give a size.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    char src[] = "Hey";',
      '    char dst[4];',
      '    int i = 0;',
      "    while (src[i] != '\\0') {",
      '        dst[i] = src[i];',
      '        i++;',
      '    }',
      "    dst[i] = '\\0';",
      '    printf("%s\\n", dst);',
      '    return 0;',
      '}',
    ],
    loopLine: 6,
    watch: ['i', 'dst'],
    task: 'Fill i, dst and T/F at every check.',
  },
};
export default short;
