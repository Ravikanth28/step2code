import type { Short } from '../types';

const V = ['29', '14', '41', '8', '35', '20'];
const MS = [
  'void mergeSort(int a[], int l, int r) {',
  '  if (l >= r) return;',
  '  int m = (l + r) / 2;',
  '  mergeSort(a, l, m);',
  '  mergeSort(a, m + 1, r);',
  '  merge(a, l, m, r);',
  '}',
];
const calls = (n: number, hl = n - 1) => ({ title: 'calls', v: ['mergeSort(0,5)', 'mergeSort(0,2)', 'mergeSort(0,1)', 'mergeSort(0,0)'].slice(0, n), hl });
const A = (ptr: number | null, ok: number[] = []) => ({ name: 'A', v: ['14', '29', '41'], ok, ...(ptr === null ? {} : { ptr: { i: ptr }, hl: [ptr] }) });
const B = (ptr: number | null, ok: number[] = []) => ({ name: 'B', v: ['8', '20', '35'], ok, ...(ptr === null ? {} : { ptr: { j: ptr }, hl: [ptr] }) });
const C = (n: number) => {
  const all = ['8', '14', '20', '29', '35', '41'];
  return { name: 'C', v: all.map((x, i) => (i < n ? x : '')), ok: Array.from({ length: n }, (_, i) => i), ptr: { k: n } };
};

const short: Short = {
  slug: 'merge-sort',
  title: 'Merge sort',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Sort {1 lakh} marks. Merge sort steps, about?',
      options: ['17 lakh', '1000 crore'],
      answer: 0,
      say: 'One lakh marks. About how many steps does merge sort need?',
      cap: [[4.6, 'n log n, not n²']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Merge two {sorted} lists',
      pic: 'train',
      pic2: 'list-ordered',
      cards: [
        ['Platform 1 times', 'left half, sorted'],
        ['Platform 2 times', 'right half, sorted'],
        ['Show the earlier one', 'take the smaller'],
        ['Main station board', 'merged array'],
      ],
      say: 'Two sorted timetables, one main board. Keep picking the earlier of the two next trains.',
      cap: [[6.5, 'Merging sorted lists is easy']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Split until {one} is left',
      code: MS,
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: V, hl: [0, 1, 2, 3, 4, 5], ptr: { l: 0, r: 5 } }], stack: calls(1) },
        { at: 1.3, ln: 3, arr: [{ name: 'a', v: V, hl: [0, 1, 2, 3, 4, 5], ptr: { l: 0, m: 2, r: 5 } }] },
        { at: 2.4, ln: 4, arr: [{ name: 'a', v: V, hl: [0, 1, 2], ptr: { l: 0, r: 2 } }], stack: calls(2) },
        { at: 3.6, ln: 4, arr: [{ name: 'a', v: V, hl: [0, 1], ptr: { l: 0, r: 1 } }], stack: calls(3) },
        { at: 4.8, ln: 4, arr: [{ name: 'a', v: V, hl: [0], ptr: { l: 0, r: 0 } }], stack: calls(4) },
        { at: 5.9, ln: 2, arr: [{ name: 'a', v: V, ok: [0], ptr: { l: 0, r: 0 } }] },
        { at: 7.4, ln: 5, arr: [{ name: 'a', v: V, ok: [0], hl: [1], ptr: { l: 1, r: 1 } }], stack: { title: 'calls', v: ['mergeSort(0,5)', 'mergeSort(0,2)', 'mergeSort(0,1)', 'mergeSort(1,1)'], hl: 3 } },
        { at: 8.4, ln: 2, arr: [{ name: 'a', v: V, ok: [0, 1] }] },
        { at: 9.4, ln: 6, arr: [{ name: 'a', v: ['14', '29', '41', '8', '35', '20'], ok: [0, 1] }], stack: calls(3) },
      ],
      say: 'mergeSort halves the range and calls itself, again and again, until one number is left. One number is already sorted.',
      cap: [[9.6, 'Then merge back up']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Merge: take the {smaller} front',
      code: [
        'int A[3] = {14, 29, 41}, i = 0;',
        'int B[3] = {8, 20, 35}, j = 0;',
        'int C[6], k = 0;',
        'while (i < 3 && j < 3) {',
        '  if (A[i] <= B[j]) C[k++] = A[i++];',
        '  else C[k++] = B[j++];',
        '}',
        'printf("%d placed, %d left", k, A[i]);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [A(null)] },
        { at: 0.8, ln: 2, arr: [A(null), B(null)] },
        { at: 1.4, ln: 3, arr: [A(null), B(null), C(0)] },
        { at: 2.4, ln: 4, arr: [A(0), B(0), C(0)] },
        { at: 3.4, ln: 5 },
        { at: 4.6, ln: 6, arr: [A(0), B(1, [0]), C(1)] },
        { at: 5.1, ln: 5, arr: [A(1, [0]), B(1, [0]), C(2)] },
        { at: 5.8, ln: 6, arr: [A(1, [0]), B(2, [0, 1]), C(3)] },
        { at: 6.4, ln: 5, arr: [A(2, [0, 1]), B(2, [0, 1]), C(4)] },
        { at: 7.3, ln: 6, arr: [A(2, [0, 1]), B(null, [0, 1, 2]), C(5)] },
        { at: 8.8, ln: 4, check: ['j < 3', false] },
        { at: 10.2, ln: 8, check: null, out: '5 placed, 41 left' },
      ],
      say: 'Both halves are sorted. Compare the fronts, copy the smaller: 8, 14, 20, 29, 35. B runs out, so 41 is left over.',
      cap: [[11.4, 'Copy leftovers at the end']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Merge {back up}, level by level',
      code: MS,
      steps: [
        { at: 0.3, ln: 6, arr: [{ name: 'a', v: V }], vars: [{ n: 'level', v: '0' }] },
        { at: 1.2, arr: [{ name: 'a', v: ['14', '29', '41', '8', '35', '20'], hl: [0, 1, 3, 4] }], vars: [{ n: 'level', v: '1' }] },
        { at: 2.6, arr: [{ name: 'a', v: ['14', '29', '41', '8', '20', '35'], hl: [0, 1, 2, 3, 4, 5] }], vars: [{ n: 'level', v: '2' }] },
        { at: 4.0, arr: [{ name: 'a', v: ['8', '14', '20', '29', '35', '41'], ok: [0, 1, 2, 3, 4, 5] }], vars: [{ n: 'level', v: '3', s: 'good' }] },
      ],
      say: 'Merging climbs back up: log n levels, each touching all n numbers. So, n log n.',
      cap: [[6, 'O(n log n), every case']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`l >= r`', 'one number: stop'],
        ['merge', 'take the smaller front'],
        ['O(n log n)', 'best, average, worst'],
        ['temp array', 'O(n) extra memory'],
      ],
      say: 'Split to one, merge smaller fronts first, always n log n.',
    },
    {
      kind: 'bug',
      d: 9,
      code: [
        'void mergeSort(int a[], int l, int r) {',
        '  if (l > r) return;',
        '  int m = (l + r) / 2;',
        '  mergeSort(a, l, m);',
        '  mergeSort(a, m + 1, r);',
        '  merge(a, l, m, r);',
        '}',
      ],
      bad: 2,
      options: ['  if (l >= r) return;', '  if (l < r) return;'],
      answer: 0,
      why: 'With one number, l equals r. l > r is false, so it calls mergeSort(a, l, l) again, forever. Stop when l >= r.',
      say: 'Bug hunt! This never stops calling itself, and the stack overflows. Fix it.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

void merge(int a[], int l, int m, int r) {
    int t[8];
    int i = l, j = m + 1, k = 0;
    while (i <= m && j <= r) {
        if (a[i] <= a[j]) t[k++] = a[i++];
        else t[k++] = a[j++];
    }
    while (i <= m) t[k++] = a[i++];
    while (j <= r) t[k++] = a[j++];
    for (int x = 0; x < k; x++) a[l + x] = t[x];
}

void mergeSort(int a[], int l, int r) {
    if (l >= r) return;
    int m = (l + r) / 2;
    mergeSort(a, l, m);
    mergeSort(a, m + 1, r);
    merge(a, l, m, r);
}

int main() {
    int a[6] = {29, 14, 41, 8, 35, 20};
    mergeSort(a, 0, 5);
    for (int i = 0; i < 6; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ['void mergeSort(int a[], int l, int r) {', '  if (l >= r) return;', '  int m = (l + r) / 2;', '  mergeSort(a, l, m);', '  mergeSort(a, m, r);', '  merge(a, l, m, r);', '}'],
      bad: 5,
      options: ['  mergeSort(a, m + 1, r);', '  mergeSort(a, m - 1, r);'],
      answer: 0,
      why: 'The right half starts after m. With two numbers, l = 0 and r = 1 give m = 0, so mergeSort(a, 0, 1) calls itself again forever.',
    },
    {
      code: ['while (i < 3 && j < 3) {', '  if (A[i] <= B[j]) C[k++] = A[i++];', '  else C[k++] = B[j++];', '}', 'while (i < 3) C[k++] = B[j++];', 'while (j < 3) C[k++] = B[j++];'],
      bad: 5,
      options: ['while (i < 3) C[k++] = A[i++];', 'while (i < 3) C[k++] = A[j++];'],
      answer: 0,
      why: 'The leftovers of A must be copied from A, and i must move on, or the loop never ends.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int A[3] = {14, 29, 41};',
      '    int B[3] = {8, 20, 35};',
      '    int C[6];',
      '    int i = 0, j = 0, k = 0;',
      '    while (i < 3 && j < 3) {',
      '        if (A[i] <= B[j]) C[k++] = A[i++];',
      '        else C[k++] = B[j++];',
      '    }',
      '    while (i < 3) C[k++] = A[i++];',
      '    while (j < 3) C[k++] = B[j++];',
      '    for (int x = 0; x < 6; x++) printf("%d ", C[x]);',
      '    printf("\\n");',
      '    return 0;',
      '}',
    ],
    loopLine: 7,
    watch: ['i', 'j', 'k'],
    task: 'Fill i, j, k and T/F at every check.',
  },
};
export default short;
