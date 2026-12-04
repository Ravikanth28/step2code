import type { SelfQ, TopicProgram } from '@/components/learn/TopicPractice';
import type { LessonPracticeData } from '@/components/learn/LessonPractice';

// Practice for the lesson "Pointer basics": written self-check questions and programs.
// Programs run on the memory engine (mem: true), so "Run step by step" draws the boxes and arrows.
const selfCheck: SelfQ[] = [
  {
    kind: 'Trace',
    q: 'What does this print?',
    code: ['int x = 5;', 'int *p = &x;', '*p = 12;', 'printf("%d %d", x, *p);'],
    check: { type: 'exact', answers: ['12 12'] },
    answer: <p><code>12 12</code>. p points at x, so writing through <code>*p</code> changes x itself.</p>,
  },
  {
    kind: 'Explain',
    q: <>In <code>int *p = &amp;x;</code> and <code>*p = 7;</code>, what do <code>&amp;</code> and <code>*</code> mean?</>,
    check: {
      type: 'points',
      points: [
        { label: '& gives the address of a variable', any: [/&[\s\S]{0,40}address|address[\s\S]{0,20}of/i] },
        { label: '* goes to the box the pointer points at (the value there)', any: [/\*[\s\S]{0,50}(value|box|go(es)? to|follow|points? (to|at)|contents?|derefer)|derefer|value at/i] },
      ],
    },
    answer: <p><code>&amp;x</code> gives the <b>address of</b> x. <code>*p</code> <b>follows the arrow</b>: it is the box p points at, so <code>*p = 7</code> writes 7 into x.</p>,
  },
  {
    kind: 'Trace',
    q: 'Two pointers. What does this print?',
    code: ['int a = 3, b = 7;', 'int *p = &a;', 'int *q = &b;', '*p = *p + *q;', 'p = q;', '*p = 1;', 'printf("%d %d", a, b);'],
    check: { type: 'exact', answers: ['10 1'] },
    answer: <p><code>10 1</code>. First a becomes 3 + 7 = 10. Then <code>p = q</code> makes p point at b, so <code>*p = 1</code> changes b.</p>,
  },
  {
    kind: 'Explain',
    q: <>Why does <code>void swap(int a, int b)</code> not swap the caller's variables, and how do pointers fix it?</>,
    check: {
      type: 'points',
      points: [
        { label: 'The function gets copies (pass by value)', any: [/cop(y|ies)|by value|own (variables|boxes)|local/i] },
        { label: 'Pass the addresses (int *a, int *b; swap(&x, &y)) and change *a, *b', any: [/address|pointer|&x|\*a|int \*/i] },
      ],
    },
    answer: <p>The function only gets <b>copies</b> of x and y, so swapping the copies changes nothing outside. Pass the <b>addresses</b> instead (<code>swap(&amp;x, &amp;y)</code> with <code>int *a, int *b</code>) and swap <code>*a</code> and <code>*b</code>, which are the real boxes.</p>,
  },
  {
    kind: 'Find the bug',
    q: <>What is wrong with <code>int *p;</code> followed by <code>*p = 5;</code>?</>,
    check: {
      type: 'points',
      points: [{ label: 'p was never given an address: it points at a random (garbage) place', any: [/not (pointing|initiali|given|set|assigned)|never (given|set|assigned|initiali)|uninitiali|garbage|wild|random|nowhere|no address|unknown/i] }],
    },
    answer: <p>p was <b>never given an address</b>. It holds a garbage value, so <code>*p = 5</code> writes into some random place. Point it first: <code>p = &amp;x;</code> (or set it to NULL until it has a real target).</p>,
  },
];

const programs: TopicProgram[] = [
  {
    id: 'pb-swap',
    level: 'Easy',
    mem: true,
    title: 'A swap that really swaps',
    task: (
      <p>
        Finish <code>swap(int *a, int *b)</code> so it swaps the two boxes it points at. main reads two numbers and prints them after the swap.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'void swap(int *a, int *b) {', '    // swap *a and *b', '}', '', 'int main() {', '    int x, y;', '    scanf("%d %d", &x, &y);', '    swap(&x, &y);', '    printf("After: %d %d\\n", x, y);', '    return 0;', '}'],
    tests: [
      { input: '3 8', expect: 'After: 8 3\n' },
      { input: '-1 0', expect: 'After: 0 -1\n' },
      { input: '5 5', expect: 'After: 5 5\n', hidden: true },
    ],
    hints: ['Keep one value safe first: int t = *a;', '*a = *b; then *b = t;'],
    solution: ['#include <stdio.h>', '', 'void swap(int *a, int *b) {', '    int t = *a;', '    *a = *b;', '    *b = t;', '}', '', 'int main() {', '    int x, y;', '    scanf("%d %d", &x, &y);', '    swap(&x, &y);', '    printf("After: %d %d\\n", x, y);', '    return 0;', '}'],
  },
  {
    id: 'pb-divide',
    level: 'Medium',
    mem: true,
    title: 'Two answers from one function',
    task: (
      <p>
        A function can return only one value, but pointers let it fill in more. Finish <code>divide(a, b, &amp;q, &amp;r)</code>: it stores a / b in q and a % b in r.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'void divide(int a, int b, int *q, int *r) {', '', '}', '', 'int main() {', '    int a, b, q = 0, r = 0;', '    scanf("%d %d", &a, &b);', '    divide(a, b, &q, &r);', '    printf("Quotient: %d Remainder: %d\\n", q, r);', '    return 0;', '}'],
    tests: [
      { input: '17 5', expect: 'Quotient: 3 Remainder: 2\n' },
      { input: '20 4', expect: 'Quotient: 5 Remainder: 0\n' },
      { input: '3 7', expect: 'Quotient: 0 Remainder: 3\n', hidden: true },
    ],
    hints: ['Write into the boxes q and r point at: *q = …; *r = …;'],
    solution: ['#include <stdio.h>', '', 'void divide(int a, int b, int *q, int *r) {', '    *q = a / b;', '    *r = a % b;', '}', '', 'int main() {', '    int a, b, q = 0, r = 0;', '    scanf("%d %d", &a, &b);', '    divide(a, b, &q, &r);', '    printf("Quotient: %d Remainder: %d\\n", q, r);', '    return 0;', '}'],
  },
  {
    id: 'pb-min-max',
    level: 'Medium',
    mem: true,
    title: 'Smallest and largest in one call',
    task: (
      <p>
        Finish <code>minMax(a, n, &amp;mn, &amp;mx)</code>: it walks the array once and fills in both the smallest and the largest value.
      </p>
    ),
    starter: ['#include <stdio.h>', '', 'void minMax(int a[], int n, int *mn, int *mx) {', '', '}', '', 'int main() {', '    int n, a[50], mn = 0, mx = 0;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    minMax(a, n, &mn, &mx);', '    printf("Min: %d Max: %d\\n", mn, mx);', '    return 0;', '}'],
    tests: [
      { input: '5 4 9 1 7 3', expect: 'Min: 1 Max: 9\n' },
      { input: '3 -2 -8 -5', expect: 'Min: -8 Max: -2\n' },
      { input: '1 6', expect: 'Min: 6 Max: 6\n', hidden: true },
    ],
    hints: ['Start with *mn = a[0]; *mx = a[0];', 'For i from 1: if (a[i] < *mn) *mn = a[i]; same idea for *mx.'],
    solution: ['#include <stdio.h>', '', 'void minMax(int a[], int n, int *mn, int *mx) {', '    *mn = a[0];', '    *mx = a[0];', '    for (int i = 1; i < n; i++) {', '        if (a[i] < *mn) {', '            *mn = a[i];', '        }', '        if (a[i] > *mx) {', '            *mx = a[i];', '        }', '    }', '}', '', 'int main() {', '    int n, a[50], mn = 0, mx = 0;', '    scanf("%d", &n);', '    for (int i = 0; i < n; i++) {', '        scanf("%d", &a[i]);', '    }', '    minMax(a, n, &mn, &mx);', '    printf("Min: %d Max: %d\\n", mn, mx);', '    return 0;', '}'],
  },
];

export const practice: LessonPracticeData = { topic: 'pointers', selfCheck, programs };
