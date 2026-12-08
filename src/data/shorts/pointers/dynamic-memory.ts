import type { Short } from '../types';

const short: Short = {
  slug: 'dynamic-memory',
  title: 'malloc and free',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Room for {3} ints. How many bytes?',
      code: ['int *m = malloc(3 * sizeof(int));'],
      options: ['3', '12', '24'],
      answer: 1,
      say: 'malloc asks for room for three ints. How many bytes?',
      cap: [[4.6, '3 × 4 bytes = 12']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Rent chairs from a {tent house}',
      pic: 'store',
      cards: [
        ['Tent house stock', 'the heap'],
        ['Rent 50 chairs', 'malloc(50 * size)'],
        ['Chairs at your place', 'address in a pointer'],
        ['Return them after', 'free(p)'],
      ],
      say: 'Rent the chairs you need, return them after. That is malloc and free.',
      cap: [[6.5, 'Ask while the program runs']],
    },
    {
      kind: 'memory',
      d: 11,
      head: 'A {heap} block for 3 ints',
      rows: [
        { label: '0x1000', cells: 4, note: 'heap · m[0]' },
        { label: '0x1004', cells: 4, note: 'heap · m[1]' },
        { label: '0x1008', cells: 4, note: 'heap · m[2]' },
        { label: 'm', cells: 8, note: 'stack · holds 0x1000' },
      ],
      foot: 'The block stays until free(m)',
      say: 'malloc takes a block from the heap, three ints, and m keeps its address. The block stays until you free it.',
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Ask, check, use, {free}',
      code: ['int n = 3;', 'int *m = malloc(n * sizeof(int));', 'if (m == NULL) return 1;', 'm[0] = 70; m[1] = 85; m[2] = 60;', 'printf("%d", m[1]);', 'free(m);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'n', t: 'int', v: '3' }] },
        { at: 0.9, ln: 2 },
        { at: 1.6, arr: [{ name: 'heap block', v: ['?', '?', '?'] }] },
        {
          at: 3.2,
          vars: [
            { n: 'n', t: 'int', v: '3' },
            { n: 'm', t: 'int *', v: '0x1000', s: 'hot' },
          ],
        },
        {
          at: 4.9,
          ln: 3,
          vars: [
            { n: 'n', t: 'int', v: '3' },
            { n: 'm', t: 'int *', v: '0x1000' },
          ],
        },
        { at: 8.4, ln: 4, arr: [{ name: 'heap block', v: ['70', '85', '60'] }] },
        { at: 9.6, ln: 5, arr: [{ name: 'heap block', v: ['70', '85', '60'], hl: [1] }] },
        { at: 10.1, out: '85' },
        { at: 10.8, ln: 6, arr: [{ name: 'freed', v: ['?', '?', '?'], bad: [0, 1, 2] }] },
      ],
      say: 'malloc gives room for three ints and returns the address. If it is NULL, there was no memory. Use it like an array, then free it.',
      cap: [[6, 'NULL = no memory left']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'After free, {hands off}',
      code: ['int *p = malloc(sizeof(int));', '*p = 42;', 'free(p);', 'p = NULL;'],
      steps: [
        {
          at: 0.2,
          ln: 1,
          vars: [
            { n: 'p', t: 'int *', v: '0x1000' },
            { n: 'heap', t: 'int', v: '?' },
          ],
        },
        {
          at: 0.6,
          ln: 2,
          vars: [
            { n: 'p', t: 'int *', v: '0x1000' },
            { n: 'heap', t: 'int', v: '42' },
          ],
        },
        {
          at: 1.2,
          ln: 3,
          vars: [
            { n: 'p', t: 'int *', v: '0x1000', s: 'bad' },
            { n: 'heap', t: 'int', v: 'freed', s: 'bad' },
          ],
        },
        {
          at: 3.2,
          ln: 4,
          vars: [
            { n: 'p', t: 'int *', v: 'NULL', s: 'good' },
            { n: 'heap', t: 'int', v: 'freed', s: 'bad' },
          ],
        },
      ],
      say: 'After free, the block is not yours. So set p to NULL, pointing nowhere.',
      cap: [[5, 'Using it now = a bug']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`malloc`', 'ask for bytes'],
        ['`sizeof(int)`', 'bytes in one int'],
        ['`free(p)`', 'give it back'],
      ],
      say: 'malloc asks, size of counts bytes, free gives it back.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int n = 3;', 'int *m = malloc(n);', 'm[2] = 60;'],
      bad: 2,
      options: ['int *m = malloc(n * sizeof(int));', 'int *m = malloc(sizeof(n));'],
      answer: 0,
      why: 'malloc counts bytes. malloc(3) is just 3 bytes, but 3 ints need 12.',
      say: 'Bug hunt! We need room for three ints. Tap the right fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    printf("How many students? ");
    scanf("%d", &n);
    int *m = malloc(n * sizeof(int));
    if (m == NULL) {
        printf("No memory!\\n");
        return 1;
    }
    int best = 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &m[i]);
        if (m[i] > best) best = m[i];
    }
    printf("\\nhighest mark = %d\\n", best);
    free(m);
    m = NULL;
    return 0;
}`,
    input: '3\n70 85 60',
  },
  more: [
    {
      code: ['int *m = malloc(3 * sizeof(int));', 'free(m);', 'free(m);'],
      bad: 3,
      options: ['m = NULL;', 'free(&m);'],
      answer: 0,
      why: 'A block is freed only once. Freeing it again is a double free. Set m = NULL instead.',
    },
    {
      code: ['int *c = malloc(3 * sizeof(int));', 'printf("%d", c[0]); // want 0'],
      bad: 1,
      options: ['int *c = calloc(3, sizeof(int));', 'int *c = malloc(3);'],
      answer: 0,
      why: 'malloc leaves garbage in the block. calloc fills it with zeros.',
    },
  ],
};
export default short;
