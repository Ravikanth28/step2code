import type { Short } from '../types';

const R = ['2', '8', '4', '7', '10', '1'];
const sb = (sum: string, best: string, hot: 'sum' | 'best' | null = null) => [
  { n: 'sum', t: 'int', v: sum, ...(hot === 'sum' ? { s: 'hot' as const } : {}) },
  { n: 'best', t: 'int', v: best, ...(hot === 'best' ? { s: 'hot' as const } : {}) },
];

const short: Short = {
  slug: 'sliding-window',
  title: 'Sliding window',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Window sum {14}. Drop 2, add 7. New sum?',
      options: ['19', '23', '14'],
      answer: 0,
      say: 'The window sum is 14. Drop 2, add 7. New sum?',
      cap: [[4.6, '14 − 2 + 7 = 19']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Best {3 overs} in a row',
      pic: 'trophy',
      cards: [
        ['Runs in each over', 'a[i]'],
        ['3 overs in a row', 'window of k = 3'],
        ['Next over comes in', 'add a[i]'],
        ['Oldest over leaves', 'subtract a[i - k]'],
      ],
      say: 'Best 3 overs in a row? Slide along: add the new over, drop the oldest.',
      cap: [[6.4, 'No need to add all 3 again']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'First window: {add 3}',
      code: ['int a[6] = {2, 8, 4, 7, 10, 1};', 'int k = 3, sum = 0;', 'for (int i = 0; i < k; i++)', '  sum += a[i];', 'printf("first window = %d", sum);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: R }] },
        { at: 1.2, ln: 2, vars: [{ n: 'sum', t: 'int', v: '0' }] },
        { at: 4.4, ln: 4, arr: [{ name: 'a', v: R, hl: [0], ptr: { i: 0 } }], vars: [{ n: 'sum', t: 'int', v: '2' }] },
        { at: 4.9, ln: 4, arr: [{ name: 'a', v: R, hl: [0, 1], ptr: { i: 1 } }], vars: [{ n: 'sum', t: 'int', v: '10' }] },
        { at: 5.4, ln: 4, arr: [{ name: 'a', v: R, hl: [0, 1, 2], ptr: { i: 2 } }], vars: [{ n: 'sum', t: 'int', v: '14', s: 'hot' }] },
        { at: 6.6, ln: 5, arr: [{ name: 'a', v: R, hl: [0, 1, 2] }], out: 'first window = 14' },
      ],
      say: 'Runs in 6 overs. Add the first 3 overs once: 2, 8 and 4 make 14.',
      cap: [[7.4, 'Window = boxes 0 to 2']],
    },
    {
      kind: 'watch',
      d: 15,
      head: 'Slide: {+ new, − old}',
      code: [
        'int a[6] = {2, 8, 4, 7, 10, 1}, k = 3;',
        'int sum = 14, best = 14;',
        'for (int i = k; i < 6; i++) {',
        '  sum = sum + a[i] - a[i - k];',
        '  if (sum > best) best = sum;',
        '}',
        'printf("best = %d", best);',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: R, hl: [0, 1, 2] }] },
        { at: 0.9, ln: 2, vars: sb('14', '14') },
        { at: 2.0, ln: 3, arr: [{ name: 'a', v: R, hl: [0, 1, 2], ptr: { i: 3 } }] },
        { at: 3.0, ln: 4, arr: [{ name: 'a', v: R, hl: [1, 2, 3], bad: [0], ptr: { i: 3 } }], vars: sb('19', '14', 'sum') },
        { at: 4.6, ln: 5, vars: sb('19', '19', 'best') },
        { at: 6.0, ln: 4, arr: [{ name: 'a', v: R, hl: [2, 3, 4], bad: [1], ptr: { i: 4 } }], vars: sb('21', '19', 'sum') },
        { at: 7.6, ln: 5, vars: sb('21', '21', 'best') },
        { at: 10.0, ln: 4, arr: [{ name: 'a', v: R, hl: [3, 4, 5], bad: [2], ptr: { i: 5 } }], vars: sb('18', '21', 'sum') },
        { at: 11.4, ln: 5, vars: sb('18', '21') },
        { at: 12.4, ln: 7, arr: [{ name: 'a', v: R, ok: [2, 3, 4] }], vars: sb('18', '21', 'best'), out: 'best = 21' },
      ],
      say: 'Start with 14. Slide right: 7 comes in, 2 leaves, 19. Then 10 in, 8 out, 21, the best. Then 1 in, 4 out, 18.',
      cap: [[13.2, '2 steps per slide']],
    },
    {
      kind: 'memory',
      d: 8,
      head: 'Work per {window}',
      rows: [
        { label: 'add all again', cells: 6, note: 'k = 6: 6 steps' },
        { label: 'slide', cells: 2, note: '2 steps', vals: ['+', '−'] },
      ],
      foot: 'n windows: n × k steps vs 2n steps',
      say: 'Re-adding costs k steps per window, sliding just two. That is order n.',
      cap: [[6.2, 'O(n), whatever k is']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['first window', 'add a[0] … a[k − 1]'],
        ['`+ a[i]`', 'new one comes in'],
        ['`- a[i - k]`', 'old one leaves'],
        ['`best = sum`', 'start here, never 0'],
      ],
      say: 'Build the first window, then add the new, drop the old.',
    },
    {
      kind: 'bug',
      d: 9,
      code: [
        'int a[5] = {-5, -2, -8, -1, -3}, k = 2;',
        'int sum = a[0] + a[1];',
        'int best = 0;',
        'for (int i = k; i < 5; i++) {',
        '  sum = sum + a[i] - a[i - k];',
        '  if (sum > best) best = sum;',
        '}',
        'printf("%d", best);',
      ],
      bad: 3,
      options: ['int best = sum;', 'int best = 1;'],
      answer: 0,
      why: 'Every window here is negative, so none beats 0 and it prints 0. Start best with a real window: the first sum.',
      say: 'Bug hunt! All numbers are negative, yet this prints 0. Find the wrong line.',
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
    int a[6] = {2, 8, 4, 7, 10, 1};
    int n = 6, k = 3, sum = 0;
    for (int i = 0; i < k; i++) sum += a[i];
    int best = sum;
    printf("overs 1-3: %d runs\\n", sum);
    for (int i = k; i < n; i++) {
        sum = sum + a[i] - a[i - k];
        printf("overs %d-%d: %d runs\\n", i - k + 2, i + 1, sum);
        if (sum > best) best = sum;
    }
    printf("best %d overs in a row: %d runs\\n", k, best);
    return 0;
}`,
  },
  more: [
    {
      code: ['for (int i = k; i < n; i++) {', '  sum = sum + a[i] - a[i - 1];', '  if (sum > best) best = sum;', '}'],
      bad: 2,
      options: ['  sum = sum + a[i] - a[i - k];', '  sum = sum + a[i] - a[k];'],
      answer: 0,
      why: 'The number that leaves is k places behind the new one: a[i - k].',
    },
    {
      code: ['int sum = 0;', 'for (int i = 0; i < k; i++) sum += a[i];', 'int best = sum;', 'for (int i = 0; i < n; i++) {', '  sum = sum + a[i] - a[i - k];', '  if (sum > best) best = sum;', '}'],
      bad: 4,
      options: ['for (int i = k; i < n; i++) {', 'for (int i = 1; i < n; i++) {'],
      answer: 0,
      why: 'The first window already holds a[0] to a[k - 1], so the first new number is a[k]. Starting at 0 reads a[-k], outside the array.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[6] = {2, 8, 4, 7, 10, 1};',
      '    int k = 3, sum = 0;',
      '    for (int i = 0; i < k; i++) sum += a[i];',
      '    int best = sum;',
      '    for (int i = k; i < 6; i++) {',
      '        sum = sum + a[i] - a[i - k];',
      '        if (sum > best) best = sum;',
      '    }',
      '    printf("best %d overs in a row: %d runs\\n", k, best);',
      '    return 0;',
      '}',
    ],
    loopLine: 7,
    watch: ['i', 'sum', 'best'],
    task: 'Fill i, sum, best and T/F at every check.',
  },
};
export default short;
