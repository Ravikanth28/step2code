import type { Short } from '../types';

const short: Short = {
  slug: 'function-prototypes',
  title: 'Function prototypes',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'main calls `cube()`, written {below} main. Then?',
      options: ['Works fine', 'Compiler complains'],
      answer: 1,
      say: 'main calls cube, but cube is written below main. What happens?',
      cap: [[4.6, 'cube was not seen yet']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A prototype is a {promise}',
      pic: 'book-open',
      cards: [
        ['Contents page', 'prototypes on top'],
        ['Chapter name, page', 'name and types'],
        ['Chapter comes later', 'body below main'],
      ],
      say: 'Like a contents page, a prototype lists the function first, and the body comes later.',
      cap: [[6, 'Promise first, body later']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'The compiler reads {top to bottom}',
      code: ['int main() {', '  printf("%d", cube(3));', '  return 0;', '}', 'int cube(int x) {', '  return x * x * x;', '}'],
      steps: [
        { at: 0.3, ln: 1 },
        { at: 3.6, ln: 2, mark: { ln: 2, s: 'bad' } },
        { at: 4.6, check: ['cube known yet?', false] },
        { at: 7.6, ln: 5 },
      ],
      say: 'The compiler reads top to bottom. At line 2, cube is not known yet, because it is written below.',
      cap: [[5.5, 'cube? Never heard of it']],
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Promise at the {top}',
      code: ['int cube(int x);', 'int main() {', '  printf("%d", cube(3));', '  return 0;', '}', 'int cube(int x) {', '  return x * x * x;', '}'],
      steps: [
        { at: 0.3, ln: 1, mark: { ln: 1, s: 'good' } },
        { at: 5.9, ln: 3, check: ['cube known?', true] },
        { at: 8.2, ln: 6, check: null, vars: [{ n: 'x', t: 'int', v: '3' }] },
        { at: 9.4, ln: 7, vars: [{ n: 'x', t: 'int', v: '3' }, { n: 'returns', v: '27', s: 'hot' }] },
        { at: 10.6, ln: 3, vars: null, out: '27' },
      ],
      say: 'Add a prototype at the top, with a semicolon and no body. Now cube is known. It gets 3 and returns 27.',
      cap: [[2.5, 'Ends with ; and no body']],
    },
    {
      kind: 'memory',
      d: 8,
      head: 'The usual {C file}',
      rows: [
        { label: '#include', cells: 1, note: 'tools' },
        { label: 'prototypes', cells: 2, note: 'promises, end in ;' },
        { label: 'main()', cells: 4, note: 'the big picture' },
        { label: 'functions', cells: 6, note: 'the full bodies' },
      ],
      foot: 'stdio.h is full of prototypes',
      say: 'A usual C file: includes, prototypes, main, then the function bodies below.',
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {the promise}',
      lines: [
        ['`int cube(int x);`', 'prototype'],
        ['`;` at the end', 'no body here'],
        ['types', 'must match the body'],
        ['`int cube(int);`', 'names are optional'],
      ],
      say: 'Promise on top, ends in a semicolon, types match the body.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['float area(int w, int h);', 'int main() {', '  printf("%d", area(5, 3));', '  return 0;', '}', 'int area(int w, int h) {', '  return w * h;', '}'],
      bad: 1,
      options: ['int area(int w, int h);', 'float area(int w, int h)'],
      answer: 0,
      why: 'The promise and the body must match. The body returns an int, so the prototype must say int too.',
      say: 'Bug hunt! The compiler says conflicting types. Find the line and fix it.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int area(int w, int h);
int perimeter(int w, int h);

int main() {
    int w = 5, h = 3;
    printf("Area = %d\\n", area(w, h));
    printf("Perimeter = %d\\n", perimeter(w, h));
    return 0;
}

int area(int w, int h) {
    return w * h;
}

int perimeter(int w, int h) {
    return 2 * (w + h);
}`,
  },
  more: [
    {
      code: ['int square(int n)', 'int main() {', '  printf("%d", square(6));', '  return 0;', '}', 'int square(int n) {', '  return n * n;', '}'],
      bad: 1,
      options: ['int square(int n);', 'int square(int n) {'],
      answer: 0,
      why: 'A prototype ends with a semicolon. Without it, the compiler expects a body.',
    },
    {
      code: ['int add(int a, int b);', 'int main() {', '  printf("%d", add(2));', '  return 0;', '}', 'int add(int a, int b) {', '  return a + b;', '}'],
      bad: 3,
      options: ['  printf("%d", add(2, 5));', '  printf("%d", add());'],
      answer: 0,
      why: 'The prototype promised two ints, so every call must give two values.',
    },
  ],
};
export default short;
