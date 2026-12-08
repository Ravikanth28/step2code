import type { Short } from '../types';

const short: Short = {
  slug: 'pointers-basics',
  title: 'Pointers and swap',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'swap gets {copies}. What prints?',
      code: ['void swap(int a, int b) { … }', 'int x = 5, y = 9;', 'swap(x, y);', 'printf("%d %d", x, y);'],
      options: ['9 5', '5 9'],
      answer: 1,
      say: 'swap gets x and y. Do they really swap? Guess!',
      cap: [[4.6, 'No swap! Watch why']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A copy or the {room number}?',
      pic: 'copy',
      pic2: 'door',
      cards: [
        ['Photocopy', 'swap(x, y): copies'],
        ['Room number', 'address: &x'],
        ['Slip with the number', 'pointer: int *p'],
        ['Walk in, change it', '*p = 25'],
      ],
      say: 'Functions get photocopies, so x never changes. Give the room number instead: the address.',
      cap: [[6.5, 'Pointer = stored address']],
    },
    {
      kind: 'memory',
      d: 9,
      head: 'Every box has an {address}',
      rows: [
        { label: '0x100', cells: 4, note: 'x holds 10' },
        { label: '0x108', cells: 8, note: 'p holds 0x100' },
      ],
      foot: 'p holds the address of x: p points to x',
      say: 'x holds 10. The pointer p has its own box, and it holds the address of x.',
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Change x {through p}',
      code: ['int x = 10;', 'int *p = &x;', '*p = 25;', 'printf("%d", x);'],
      steps: [
        { at: 0.3, ln: 1 },
        { at: 0.8, vars: [{ n: 'x', t: 'int', v: '10' }] },
        { at: 1.8, ln: 2 },
        {
          at: 3.6,
          vars: [
            { n: 'x', t: 'int', v: '10' },
            { n: 'p', t: 'int *', v: '0x100', s: 'hot' },
          ],
        },
        {
          at: 4.8,
          ln: 3,
          vars: [
            { n: 'x', t: 'int', v: '10' },
            { n: 'p', t: 'int *', v: '0x100' },
          ],
        },
        {
          at: 9.8,
          vars: [
            { n: 'x', t: 'int', v: '25', s: 'hot' },
            { n: 'p', t: 'int *', v: '0x100' },
          ],
        },
        { at: 11.2, ln: 4 },
        { at: 11.8, out: '25' },
      ],
      say: 'x is 10. p keeps ampersand x, its address. Star p is the box p points to, so star p equals 25 changes x.',
      cap: [[6.5, '*p is the box p points to']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Pass {addresses} to swap',
      code: ['void swap(int *a, int *b) {', '  int t = *a;', '  *a = *b;', '  *b = t;', '}', 'int x = 5, y = 9;', 'swap(&x, &y);', 'printf("%d %d", x, y);'],
      steps: [
        {
          at: 0.3,
          ln: 7,
          vars: [
            { n: 'x', t: 'int', v: '5' },
            { n: 'y', t: 'int', v: '9' },
          ],
        },
        {
          at: 1.2,
          ln: 1,
          vars: [
            { n: 'x', t: 'int', v: '5' },
            { n: 'y', t: 'int', v: '9' },
            { n: 'a', t: 'int *', v: '&x', s: 'hot' },
            { n: 'b', t: 'int *', v: '&y', s: 'hot' },
          ],
        },
        { at: 2.6, ln: 2 },
        {
          at: 3.6,
          ln: 3,
          vars: [
            { n: 'x', t: 'int', v: '9', s: 'hot' },
            { n: 'y', t: 'int', v: '9' },
            { n: 'a', t: 'int *', v: '&x' },
            { n: 'b', t: 'int *', v: '&y' },
          ],
        },
        {
          at: 4.8,
          ln: 4,
          vars: [
            { n: 'x', t: 'int', v: '9' },
            { n: 'y', t: 'int', v: '5', s: 'hot' },
            { n: 'a', t: 'int *', v: '&x' },
            { n: 'b', t: 'int *', v: '&y' },
          ],
        },
        { at: 6.4, ln: 8 },
        { at: 6.9, out: '9 5' },
      ],
      say: 'Now swap gets addresses, so star a and star b are the real x and y. Swapped!',
      cap: [[7.3, 'The real boxes swapped']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`&x`', 'the address of x'],
        ['`int *p`', 'p holds an address'],
        ['`*p`', 'the box p points to'],
      ],
      say: 'Ampersand gives an address, a pointer stores it, star follows it.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['void swap(int *a, int *b) {', '  int t = *a;', '  a = b;', '  *b = t;', '}'],
      bad: 3,
      options: ['  *a = *b;', '  &a = &b;'],
      answer: 0,
      why: 'a = b only copies an address into a. *a = *b copies the value into the real box.',
      say: 'Bug hunt! This swap does not swap. Tap the right fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

void swap(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int main() {
    int x = 10;
    int *p = &x;
    printf("x = %d, *p = %d\\n", x, *p);
    *p = 25;
    printf("now x = %d\\n", x);

    int y = 9;
    printf("before: x = %d, y = %d\\n", x, y);
    swap(&x, &y);
    printf("after:  x = %d, y = %d\\n", x, y);
    return 0;
}`,
  },
  more: [
    {
      code: ['void addOne(int *n) {', '  n = n + 1;', '}'],
      bad: 2,
      options: ['  *n = *n + 1;', '  n = &n + 1;'],
      answer: 0,
      why: 'Without the star you move the address in n, not the box it points to. *n = *n + 1 changes the real value.',
    },
    {
      code: ['int n;', 'scanf("%d", n);'],
      bad: 2,
      options: ['scanf("%d", &n);', 'scanf("%d", *n);'],
      answer: 0,
      why: 'scanf writes into your box, so it needs the address of n: &n.',
    },
  ],
};
export default short;
