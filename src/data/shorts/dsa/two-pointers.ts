import type { Short } from '../types';

const P = ['10', '25', '40', '55', '60', '85'];
const win = (L: number, R: number, ok?: boolean) => [{ name: 'a', v: P, ptr: { L, R }, ...(ok ? { ok: [L, R] } : { hl: [L, R] }) }];
const s = (v: string, hot?: boolean) => [{ n: 's', t: 'int', v, ...(hot ? { s: 'hot' as const } : {}) }];
const c = (v: string) => [{ n: 'c', t: 'int', v }];

const short: Short = {
  slug: 'two-pointers',
  title: 'Two pointers',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Every pair of 6 = {15} tries. Two pointers?',
      options: ['At most 5', 'Still 15'],
      answer: 0,
      say: 'Trying every pair of 6 prices takes 15 checks. Two pointers need?',
      cap: [[4.6, 'Each check moves a pointer']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Two snacks for exactly {₹100}',
      pic: 'receipt',
      cards: [
        ['Menu sorted by price', 'sorted array'],
        ['Cheapest + costliest', 'a[L] + a[R]'],
        ['Over ₹100?', 'R--'],
        ['Under ₹100?', 'L++'],
      ],
      say: 'Sorted menu. Over budget, drop the costliest. Under budget, drop the cheapest.',
      cap: [[6.6, 'Each step drops one item']],
    },
    {
      kind: 'watch',
      d: 7,
      head: 'The slow way: {every pair}',
      code: ['int c = 0;', 'for (int i = 0; i < 6; i++)', '  for (int j = i + 1; j < 6; j++)', '    c++;', 'printf("%d pairs to try", c);'],
      steps: [
        { at: 0.3, ln: 1, vars: c('0') },
        { at: 1.2, ln: 4, vars: c('5') },
        { at: 2.0, ln: 4, vars: c('9') },
        { at: 2.8, ln: 4, vars: c('12') },
        { at: 3.4, ln: 4, vars: c('14') },
        { at: 4.0, ln: 4, vars: [{ n: 'c', t: 'int', v: '15', s: 'bad' }] },
        { at: 4.8, ln: 5, out: '15 pairs to try' },
      ],
      say: 'The slow way tries every pair, 15 checks for 6 items, order n squared.',
    },
    {
      kind: 'watch',
      d: 16,
      head: 'L and R walk {inward}',
      code: [
        'int a[6] = {10, 25, 40, 55, 60, 85};',
        'int L = 0, R = 5;',
        'while (L < R) {',
        '  int s = a[L] + a[R];',
        '  if (s == 100) break;',
        '  if (s < 100) L++; else R--;',
        '}',
        'printf("%d + %d", a[L], a[R]);',
      ],
      steps: [
        { at: 0.2, ln: 2, arr: win(0, 5) },
        { at: 0.6, ln: 4, vars: s('95') },
        { at: 2.6, ln: 6, arr: win(1, 5) },
        { at: 4.0, ln: 4, vars: s('110') },
        { at: 6.4, ln: 6, arr: win(1, 4) },
        { at: 8.0, ln: 4, vars: s('85') },
        { at: 9.8, ln: 6, arr: win(2, 4) },
        { at: 11.2, ln: 4, vars: s('100', true) },
        { at: 12.6, ln: 5, arr: win(2, 4, true) },
        { at: 13.8, ln: 8, out: '40 + 60' },
      ],
      say: '95 is too small, so L steps right. 110 is too big, so R steps left. 85, too small, L steps again. 40 plus 60 is exactly 100!',
      cap: [[14.4, '4 checks, not 15']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Same trick: {reverse} a word',
      code: ['char w[6] = "PARTS";', 'int L = 0, R = 4;', 'while (L < R) {', '  char t = w[L]; w[L] = w[R]; w[R] = t;', '  L++; R--;', '}', 'printf("%s", w);'],
      steps: [
        { at: 0.3, ln: 2, arr: [{ name: 'w', v: ['P', 'A', 'R', 'T', 'S', '\\0'], ptr: { L: 0, R: 4 } }] },
        { at: 2.8, ln: 4, arr: [{ name: 'w', v: ['S', 'A', 'R', 'T', 'P', '\\0'], ptr: { L: 0, R: 4 }, ok: [0, 4] }] },
        { at: 4.0, ln: 5, arr: [{ name: 'w', v: ['S', 'A', 'R', 'T', 'P', '\\0'], ptr: { L: 1, R: 3 }, ok: [0, 4] }] },
        { at: 4.8, ln: 4, arr: [{ name: 'w', v: ['S', 'T', 'R', 'A', 'P', '\\0'], ptr: { L: 1, R: 3 }, ok: [0, 1, 3, 4] }] },
        { at: 5.8, ln: 5, arr: [{ name: 'w', v: ['S', 'T', 'R', 'A', 'P', '\\0'], ptr: { L: 2, R: 2 }, ok: [0, 1, 3, 4] }] },
        { at: 6.6, ln: 3, arr: [{ name: 'w', v: ['S', 'T', 'R', 'A', 'P', '\\0'], ok: [0, 1, 2, 3, 4] }] },
        { at: 7.8, ln: 7, out: 'STRAP' },
      ],
      say: 'Two pointers also reverse things. Swap the ends, then step both inward until they meet. PARTS becomes STRAP.',
      cap: [[8.6, 'Stop when L meets R']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['sorted array', 'pair sum needs it'],
        ['sum too small', '`L++`'],
        ['sum too big', '`R--`'],
        ['O(n)', 'pointers never go back'],
      ],
      say: 'Too small, move L, too big, move R. Order n.',
    },
    {
      kind: 'bug',
      d: 9,
      code: [
        'int a[4] = {10, 25, 50, 70};',
        'int L = 0, R = 3;',
        'while (L <= R) {',
        '  int s = a[L] + a[R];',
        '  if (s == 100) break;',
        '  if (s < 100) L++; else R--;',
        '}',
      ],
      bad: 3,
      options: ['while (L < R) {', 'while (L != 0) {'],
      answer: 0,
      why: 'When L == R both point at the same box, so 50 + 50 uses one item twice. A pair needs two boxes: L < R.',
      say: 'Bug hunt! This finds 50 plus 50, using one item twice. Fix it.',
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
    int a[6] = {10, 25, 40, 55, 60, 85};
    int target = 100;
    int L = 0, R = 5, found = 0;
    while (L < R) {
        int s = a[L] + a[R];
        if (s == target) {
            found = 1;
            break;
        } else if (s < target) {
            L++;
        } else {
            R--;
        }
    }
    if (found) printf("Rs.%d + Rs.%d = Rs.%d\\n", a[L], a[R], target);
    else printf("no pair\\n");

    char w[6] = "PARTS";
    int i = 0, j = 4;
    while (i < j) {
        char t = w[i];
        w[i] = w[j];
        w[j] = t;
        i++;
        j--;
    }
    printf("%s\\n", w);
    return 0;
}`,
  },
  more: [
    {
      code: ['while (L < R) {', '  int s = a[L] + a[R];', '  if (s == target) break;', '  if (s < target) R--;', '  else R--;', '}'],
      bad: 4,
      options: ['  if (s < target) L++;', '  if (s < target) L--;'],
      answer: 0,
      why: 'A small sum needs a bigger number, and the bigger numbers are to the right of L. So L moves right.',
    },
    {
      code: ['int L = 0, R = n - 1;', 'while (L < R) {', '  int t = a[L];', '  a[L] = a[R];', '  a[R] = t;', '  L++; R++;', '}'],
      bad: 6,
      options: ['  L++; R--;', '  L--; R--;'],
      answer: 0,
      why: 'The two pointers must walk towards each other: L moves right, R moves left.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[6] = {10, 25, 40, 55, 60, 85};',
      '    int target = 100;',
      '    int L = 0, R = 5, found = 0;',
      '    while (L < R) {',
      '        int s = a[L] + a[R];',
      '        if (s == target) {',
      '            found = 1;',
      '            break;',
      '        } else if (s < target) {',
      '            L++;',
      '        } else {',
      '            R--;',
      '        }',
      '    }',
      '    if (found) printf("%d + %d = %d\\n", a[L], a[R], target);',
      '    else printf("no pair\\n");',
      '    return 0;',
      '}',
    ],
    loopLine: 6,
    watch: ['L', 'R'],
    task: 'Fill L, R and T/F at every check.',
  },
};
export default short;
