import type { Short } from '../types';

const M = ['60', '75', '80', '90'];

const short: Short = {
  slug: 'arrays-to-functions',
  title: 'Arrays to functions',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'After `zero(b);` what is {b[0]}?',
      code: ['void zero(int a[]) {', '  a[0] = 0;', '}', 'int b[2] = {5, 6};'],
      options: ['5', '0'],
      answer: 1,
      say: 'We pass array b to zero. What is b of 0 now?',
      cap: [[4.6, 'Arrays are not copied!']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Arrays are {lent}, not copied',
      pic: 'key',
      cards: [
        ['Where lockers start', 'marks (no [ ])'],
        ['How many lockers', 'n'],
        ['Friend fills them', 'a[i] = …'],
        ['You see the change', 'same boxes'],
      ],
      say: "Give a friend your locker row's address and count. They use the same lockers.",
      cap: [[6.2, 'Same lockers, no copy']],
    },
    {
      kind: 'watch',
      d: 15,
      head: 'Pass the array {and its size}',
      code: ['int sum(int a[], int n) {', '  int s = 0;', '  for (int i = 0; i < n; i++)', '    s = s + a[i];', '  return s;', '}', 'int m[4] = {60, 75, 80, 90};', 'printf("%d", sum(m, 4));'],
      steps: [
        { at: 0.3, ln: 7, arr: [{ name: 'm', v: M }] },
        { at: 1.8, ln: 8 },
        { at: 3.2, ln: 2, arr: [{ name: 'a = m', v: M }], vars: [{ n: 'n', v: '4' }, { n: 's', v: '0' }] },
        { at: 5.9, ln: 4, arr: [{ name: 'a = m', v: M, ptr: { i: 0 }, hl: [0] }], vars: [{ n: 'n', v: '4' }, { n: 's', v: '60', s: 'hot' }] },
        { at: 6.9, arr: [{ name: 'a = m', v: M, ptr: { i: 1 }, hl: [1] }], vars: [{ n: 'n', v: '4' }, { n: 's', v: '135', s: 'hot' }] },
        { at: 7.9, arr: [{ name: 'a = m', v: M, ptr: { i: 2 }, hl: [2] }], vars: [{ n: 'n', v: '4' }, { n: 's', v: '215', s: 'hot' }] },
        { at: 8.9, arr: [{ name: 'a = m', v: M, ptr: { i: 3 }, hl: [3] }], vars: [{ n: 'n', v: '4' }, { n: 's', v: '305', s: 'hot' }] },
        { at: 10.4, ln: 5, arr: [{ name: 'a = m', v: M, ok: [0, 1, 2, 3] }] },
        { at: 11.4, ln: 8, vars: null, out: '305' },
      ],
      say: 'Call sum with just the name m, no brackets, and the count 4. The loop adds a of i: 60, 75, 80, 90. sum returns 305.',
      cap: [[3, 'No [ ] in the call']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Changes {stay} in the array',
      code: ['void bonus(int a[], int n) {', '  for (int i = 0; i < n; i++)', '    a[i] = a[i] + 5;', '}', 'int m[3] = {60, 72, 85};', 'bonus(m, 3);', 'printf("%d %d %d", m[0], m[1], m[2]);'],
      steps: [
        { at: 0.3, ln: 5, arr: [{ name: 'm', v: ['60', '72', '85'] }] },
        { at: 1, ln: 6 },
        { at: 1.6, ln: 3, arr: [{ name: 'm', v: ['65', '72', '85'], ptr: { i: 0 }, hl: [0] }] },
        { at: 2.4, arr: [{ name: 'm', v: ['65', '77', '85'], ptr: { i: 1 }, hl: [1] }] },
        { at: 3.2, arr: [{ name: 'm', v: ['65', '77', '90'], ptr: { i: 2 }, hl: [2] }] },
        { at: 6, ln: 7, arr: [{ name: 'm', v: ['65', '77', '90'], ok: [0, 1, 2] }] },
        { at: 7.6, out: '65 77 90' },
      ],
      say: 'bonus adds 5 to each box. It works on the same boxes as m, so main sees 65, 77, 90.',
      cap: [[5, 'Same boxes as m']],
    },
    {
      kind: 'memory',
      d: 7,
      head: 'Only the {address} travels',
      rows: [
        { label: 'm[3]', cells: 3, note: 'the boxes, in main', vals: ['65', '77', '90'] },
        { label: 'a[]', cells: 1, note: 'where m starts', vals: ['→'] },
      ],
      foot: 'a has no size: pass n too',
      say: 'a gets only the start address, not a copy, so we pass n too.',
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Array + {count} travel together',
      lines: [
        ['`int a[], int n`', 'parameters'],
        ['`f(m, n)`', 'call: no [ ]'],
        ['same boxes', 'changes stay'],
        ['`char s[]`', 'strings too'],
      ],
      say: 'Pass the name and the count, the function uses the same boxes.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int sum(int a[], int n) {', '  int s = 0;', '  for (int i = 0; i < n; i++)', '    s = s + a[i];', '  return s;', '}', 'int m[4] = {60, 75, 80, 90};', 'printf("%d", sum(m[4], 4));'],
      bad: 8,
      options: ['printf("%d", sum(m, 4));', 'printf("%d", sum(m[], 4));'],
      answer: 0,
      why: 'Pass the array by its name only. m[4] is a single box, and it is outside the array too.',
      say: 'Bug hunt! This call does not compile. Tap the right fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

void printArray(int a[], int n) {
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
}

int sum(int a[], int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s = s + a[i];
    return s;
}

void bonus(int a[], int n) {
    for (int i = 0; i < n; i++) a[i] = a[i] + 5;
}

int main() {
    int marks[4] = {60, 75, 80, 90};
    printArray(marks, 4);
    printf("Sum: %d\\n", sum(marks, 4));
    bonus(marks, 4);
    printf("After bonus: ");
    printArray(marks, 4);
    return 0;
}`,
  },
  more: [
    {
      code: ['int big(int a[], int n) {', '  int m = a[0];', '  for (int i = 1; i <= n; i++)', '    if (a[i] > m) m = a[i];', '  return m;', '}'],
      bad: 3,
      options: ['  for (int i = 1; i < n; i++)', '  for (int i = 0; i <= n; i++)'],
      answer: 0,
      why: 'The boxes are a[0] to a[n - 1]. i <= n reads one box past the end.',
    },
    {
      code: ['int len(char s[]) {', '  int c = 0;', "  while (s[c] != '0') c++;", '  return c;', '}'],
      bad: 3,
      options: ["  while (s[c] != '\\0') c++;", "  while (s[c] != 'O') c++;"],
      answer: 0,
      why: "A string ends with the null character '\\0', not the digit '0'.",
    },
  ],
};
export default short;
