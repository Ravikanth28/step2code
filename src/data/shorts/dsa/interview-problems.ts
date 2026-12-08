import type { Short } from '../types';

const K = ['-3', '4', '-1', '5', '-6', '2'];
const cb = (cur: string, best: string, hot: 'cur' | 'best' | null = null) => [
  { n: 'cur', t: 'int', v: cur, ...(hot === 'cur' ? { s: 'hot' as const } : {}) },
  { n: 'best', t: 'int', v: best, ...(hot === 'best' ? { s: 'hot' as const } : {}) },
];
const M = ['2', '2', '7', '7', '2', '7', '7'];
const vote = (i: number, cand: string, votes: string, hot = false) => ({
  arr: [{ name: 'a', v: M, ptr: { i }, hl: [i] }],
  vars: [
    { n: 'cand', t: 'int', v: cand, ...(hot ? { s: 'hot' as const } : {}) },
    { n: 'votes', t: 'int', v: votes },
  ],
});

const short: Short = {
  slug: 'interview-problems',
  title: 'Top 3 interview problems',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Roll nos. 1–7, one absent: {3 7 1 2 6 4}. Who?',
      options: ['4', '5', '6'],
      answer: 1,
      say: 'Roll numbers 1 to 7, one student is absent. Who is missing?',
      cap: [[4.6, 'Find it with one sum']],
    },
    {
      kind: 'story',
      d: 8,
      head: '3 problems, {3 patterns}',
      pic: 'graduation',
      pic2: 'building',
      cards: [
        ['Absent roll number', 'sum formula'],
        ['Best profit streak', "Kadane's running sum"],
        ['More than half votes', 'Boyer–Moore voting'],
      ],
      say: 'Placement tests love these three. Each has a slow answer and a smart one-pass answer.',
      cap: [[6.6, 'All three are O(n)']],
    },
    {
      kind: 'watch',
      d: 9,
      head: '1. Missing: the {sum} trick',
      code: [
        'int a[6] = {3, 7, 1, 2, 6, 4};',
        'int n = 7, sum = 0;',
        'int want = n * (n + 1) / 2;',
        'for (int i = 0; i < 6; i++) sum += a[i];',
        'printf("absent: %d", want - sum);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: ['3', '7', '1', '2', '6', '4'] }] },
        { at: 0.8, ln: 2, vars: [{ n: 'sum', t: 'int', v: '0' }] },
        { at: 1.4, ln: 3, vars: [{ n: 'want', t: 'int', v: '28', s: 'hot' }, { n: 'sum', t: 'int', v: '0' }] },
        { at: 3.2, ln: 4, arr: [{ name: 'a', v: ['3', '7', '1', '2', '6', '4'], hl: [0, 1, 2, 3, 4, 5] }], vars: [{ n: 'want', t: 'int', v: '28' }, { n: 'sum', t: 'int', v: '23', s: 'hot' }] },
        { at: 5.6, ln: 5, out: 'absent: 5' },
      ],
      say: '1 to 7 should total 28. The present ones total 23, so 5 is missing.',
      cap: [[7.2, 'O(n), no sorting']],
    },
    {
      kind: 'watch',
      d: 15,
      head: '2. Best streak: {Kadane}',
      code: [
        'int a[6] = {-3, 4, -1, 5, -6, 2};',
        'int cur = a[0], best = a[0];',
        'for (int i = 1; i < 6; i++) {',
        '  if (cur + a[i] > a[i]) cur += a[i];',
        '  else cur = a[i];',
        '  if (cur > best) best = cur;',
        '}',
        'printf("best = %d", best);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: K }] },
        { at: 1.0, ln: 2, arr: [{ name: 'a', v: K, hl: [0] }], vars: cb('-3', '-3') },
        { at: 2.6, ln: 5, arr: [{ name: 'a', v: K, hl: [1], ptr: { i: 1 } }], vars: cb('4', '-3', 'cur') },
        { at: 3.6, ln: 6, vars: cb('4', '4', 'best') },
        { at: 4.6, ln: 4, arr: [{ name: 'a', v: K, hl: [1, 2], ptr: { i: 2 } }], vars: cb('3', '4', 'cur') },
        { at: 6.0, ln: 4, arr: [{ name: 'a', v: K, hl: [1, 2, 3], ptr: { i: 3 } }], vars: cb('8', '4', 'cur') },
        { at: 7.0, ln: 6, vars: cb('8', '8', 'best') },
        { at: 8.0, ln: 4, arr: [{ name: 'a', v: K, hl: [1, 2, 3, 4], ptr: { i: 4 } }], vars: cb('2', '8', 'cur') },
        { at: 9.0, ln: 4, arr: [{ name: 'a', v: K, hl: [1, 2, 3, 4, 5], ptr: { i: 5 } }], vars: cb('4', '8', 'cur') },
        { at: 10.0, ln: 8, arr: [{ name: 'a', v: K, ok: [1, 2, 3] }], vars: cb('4', '8', 'best') },
        { at: 11.2, out: 'best = 8' },
      ],
      say: 'cur is the best sum ending here: extend it if that helps, else start fresh. Best run: 4, minus 1, 5, total 8.',
      cap: [[12.2, 'Running best: O(n)']],
    },
    {
      kind: 'watch',
      d: 9,
      head: '3. Majority: {voting}',
      code: [
        'int a[7] = {2, 2, 7, 7, 2, 7, 7};',
        'int cand = 0, votes = 0;',
        'for (int i = 0; i < 7; i++) {',
        '  if (votes == 0) cand = a[i];',
        '  if (a[i] == cand) votes++;',
        '  else votes--;',
        '}',
        'printf("majority = %d", cand);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: M }] },
        { at: 0.8, ln: 2, vars: [{ n: 'cand', t: 'int', v: '0' }, { n: 'votes', t: 'int', v: '0' }] },
        { at: 1.4, ln: 5, ...vote(0, '2', '1') },
        { at: 2.0, ln: 5, ...vote(1, '2', '2') },
        { at: 3.0, ln: 6, ...vote(2, '2', '1') },
        { at: 3.6, ln: 6, ...vote(3, '2', '0') },
        { at: 4.2, ln: 5, ...vote(4, '2', '1') },
        { at: 4.8, ln: 6, ...vote(5, '2', '0') },
        { at: 5.4, ln: 4, ...vote(6, '7', '1', true) },
        { at: 6.6, ln: 8, arr: [{ name: 'a', v: M, ok: [2, 3, 5, 6] }], out: 'majority = 7' },
      ],
      say: 'Matching value, plus 1, different value, minus 1. The majority survives the cancelling: 7.',
      cap: [[7.2, '7 appears 4 of 7 times']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['missing', '`n(n+1)/2 - sum`'],
        ['Kadane', 'extend or start fresh'],
        ['majority', 'same +1, other −1'],
      ],
      say: 'Sum formula, running best, voting: all one pass, order n.',
    },
    {
      kind: 'bug',
      d: 9,
      code: [
        'int a[4] = {-6, -2, -9, -4};',
        'int cur = 0, best = 0;',
        'for (int i = 1; i < 4; i++) {',
        '  if (cur + a[i] > a[i]) cur += a[i];',
        '  else cur = a[i];',
        '  if (cur > best) best = cur;',
        '}',
        'printf("%d", best);',
      ],
      bad: 2,
      options: ['int cur = a[0], best = a[0];', 'int cur = 1, best = 1;'],
      answer: 0,
      why: 'All numbers are negative, so no sum beats 0 and it prints 0. The answer must be a real part of the array, so start from a[0]. Here it is -2.',
      say: 'Bug hunt! Every number is negative, yet this prints 0. Find the wrong line.',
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
    // 1. the absent roll number
    int roll[6] = {3, 7, 1, 2, 6, 4};
    int n = 7, sum = 0;
    for (int i = 0; i < n - 1; i++) sum += roll[i];
    printf("absent: %d\\n", n * (n + 1) / 2 - sum);

    // 2. best profit streak (Kadane)
    int a[6] = {-3, 4, -1, 5, -6, 2};
    int cur = a[0], best = a[0];
    for (int i = 1; i < 6; i++) {
        if (cur + a[i] > a[i]) cur = cur + a[i];
        else cur = a[i];
        if (cur > best) best = cur;
    }
    printf("best streak: %d\\n", best);

    // 3. majority vote (Boyer-Moore)
    int v[7] = {2, 2, 7, 7, 2, 7, 7};
    int cand = 0, votes = 0;
    for (int i = 0; i < 7; i++) {
        if (votes == 0) cand = v[i];
        if (v[i] == cand) votes++;
        else votes--;
    }
    printf("majority: %d\\n", cand);
    return 0;
}`,
  },
  more: [
    {
      code: ['int a[6] = {3, 7, 1, 2, 6, 4};', 'int n = 7, sum = 0;', 'int want = n * (n + 1) / 2;', 'for (int i = 0; i < 7; i++) sum += a[i];', 'printf("absent: %d", want - sum);'],
      bad: 4,
      options: ['for (int i = 0; i < 6; i++) sum += a[i];', 'for (int i = 1; i < 7; i++) sum += a[i];'],
      answer: 0,
      why: 'Only n − 1 = 6 roll numbers are in the array. i < 7 reads a[6], past the end.',
    },
    {
      code: ['int cand = 0, votes = 0;', 'for (int i = 0; i < 7; i++) {', '  if (votes == 1) cand = a[i];', '  if (a[i] == cand) votes++;', '  else votes--;', '}'],
      bad: 3,
      options: ['  if (votes == 0) cand = a[i];', '  if (votes > 0) cand = a[i];'],
      answer: 0,
      why: 'A new candidate is picked only when the votes have cancelled down to 0.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[6] = {-3, 4, -1, 5, -6, 2};',
      '    int cur = a[0], best = a[0];',
      '    for (int i = 1; i < 6; i++) {',
      '        if (cur + a[i] > a[i]) cur = cur + a[i];',
      '        else cur = a[i];',
      '        if (cur > best) best = cur;',
      '    }',
      '    printf("best streak = %d\\n", best);',
      '    return 0;',
      '}',
    ],
    loopLine: 5,
    watch: ['i', 'cur', 'best'],
    task: 'Fill i, cur, best and T/F at every check.',
  },
};
export default short;
