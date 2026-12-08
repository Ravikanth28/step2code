import type { Short } from '../types';

const COUNT = (n: number) => [
  `int n = ${n}, one = 0, lin = 0, sq = 0;`,
  'one++;',
  'for (int i = 0; i < n; i++) lin++;',
  'for (int i = 0; i < n; i++)',
  '  for (int j = 0; j < n; j++) sq++;',
  'printf("%d %d %d", one, lin, sq);',
];
const box = (n: string, v: string, hot = false) => ({ n, v, ...(hot ? { s: 'hot' as const } : {}) });

const short: Short = {
  slug: 'time-complexity',
  title: 'Big-O',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'n doubles. A {loop in a loop} does?',
      options: ['2 times the work', '4 times the work', 'The same work'],
      answer: 1,
      say: 'Data doubles. How much more work for a nested loop?',
      cap: [[4.6, 'n × n: 4 times!']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Count {steps}, not seconds',
      pic: 'gift',
      cards: [
        ['Sweet box on the desk', 'O(1)'],
        ['One sweet each', 'O(n)'],
        ['Everyone greets all', 'O(n²)'],
      ],
      say: 'Sweets for a class: one box on the desk, one sweet each, or everyone greeting everyone.',
      cap: [[6.2, 'How work grows with n']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Count the work for {n = 4}',
      code: COUNT(4),
      steps: [
        { at: 0.3, ln: 1, vars: [box('n', '4'), box('one', '0'), box('lin', '0'), box('sq', '0')] },
        { at: 1, ln: 2, vars: [box('n', '4'), box('one', '1', true), box('lin', '0'), box('sq', '0')] },
        { at: 2.4, ln: 3, vars: [box('n', '4'), box('one', '1'), box('lin', '4', true), box('sq', '0')] },
        { at: 5.6, ln: 5, vars: [box('n', '4'), box('one', '1'), box('lin', '4'), box('sq', '4', true)] },
        { at: 6.8, vars: [box('n', '4'), box('one', '1'), box('lin', '4'), box('sq', '8', true)] },
        { at: 7.8, vars: [box('n', '4'), box('one', '1'), box('lin', '4'), box('sq', '12', true)] },
        { at: 8.8, vars: [box('n', '4'), box('one', '1'), box('lin', '4'), box('sq', '16', true)] },
        { at: 10, ln: 6, out: '1 4 16' },
      ],
      say: 'No loop: 1 step. One loop over n: 4 steps. A loop inside a loop: 4 times 4, 16 steps.',
      cap: [[10.5, 'n = 4: 1, 4, 16']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Now {n = 8}',
      code: COUNT(8),
      steps: [
        { at: 0.3, ln: 1, mark: { ln: 1, s: 'good' }, vars: [box('n', '8'), box('one', '0'), box('lin', '0'), box('sq', '0')] },
        { at: 1.8, ln: 2, vars: [box('n', '8'), box('one', '1', true), box('lin', '0'), box('sq', '0')] },
        { at: 2.9, ln: 3, vars: [box('n', '8'), box('one', '1'), box('lin', '8', true), box('sq', '0')] },
        { at: 4.2, ln: 5, vars: [box('n', '8'), box('one', '1'), box('lin', '8'), box('sq', '64', true)] },
        { at: 5.4, ln: 6, out: '1 8 64' },
      ],
      say: 'With n as 8: 1 stays 1, 4 becomes 8, 16 becomes 64.',
      cap: [[6, '×1, ×2, ×4']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Halving: {O(log n)}',
      code: ['int n = 64, steps = 0;', 'while (n > 1) {', '  n = n / 2;', '  steps++;', '}', 'printf("%d", steps);'],
      steps: [
        { at: 0.3, ln: 1, vars: [box('n', '64'), box('steps', '0')] },
        { at: 1.6, ln: 3, vars: [box('n', '32', true), box('steps', '1')] },
        { at: 2.1, vars: [box('n', '16', true), box('steps', '2')] },
        { at: 2.6, vars: [box('n', '8', true), box('steps', '3')] },
        { at: 3.1, vars: [box('n', '4', true), box('steps', '4')] },
        { at: 3.6, vars: [box('n', '2', true), box('steps', '5')] },
        { at: 4.1, vars: [box('n', '1', true), box('steps', '6')] },
        { at: 4.8, ln: 2, check: ['n > 1', false] },
        { at: 5.6, ln: 6, check: null, out: '6' },
      ],
      say: 'Halving is fast: 64, 32, 16, 8, 4, 2, 1. Just 6 steps, that is O of log n.',
      cap: [[7.5, 'Double n: just +1 step']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Read Big-O from the {loops}',
      lines: [
        ['no loop', 'O(1)'],
        ['one loop to n', 'O(n)'],
        ['loop in a loop', 'O(n²)'],
        ['halving loop', 'O(log n)'],
      ],
      say: 'One loop is O of n, nested is n squared, halving is log n.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int n = 64, steps = 0;', 'while (n > 1) {', '  n = n - 2;', '  steps++;', '}', 'printf("%d", steps);'],
      bad: 3,
      options: ['  n = n / 2;', '  n = n * 2;'],
      answer: 0,
      why: 'n - 2 takes 32 steps for 64, which grows like n: O(n). Halving with n / 2 takes only 6: O(log n).',
      say: 'Bug hunt! This should halve n, but it takes 32 steps. Fix it.',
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
    int n, one = 0, lin = 0, sq = 0, lg = 0;
    scanf("%d", &n);
    one++;
    for (int i = 0; i < n; i++) lin++;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) sq++;
    for (int k = n; k > 1; k = k / 2) lg++;
    printf("n = %d\\n", n);
    printf("O(1): %d\\n", one);
    printf("O(log n): %d\\n", lg);
    printf("O(n): %d\\n", lin);
    printf("O(n^2): %d\\n", sq);
    return 0;
}`,
    input: '8\n',
  },
  more: [
    {
      code: ['int n = 8, lin = 0;', 'for (int i = 0; i <= n; i++)', '  lin++;', 'printf("%d", lin);'],
      bad: 2,
      options: ['for (int i = 0; i < n; i++)', 'for (int i = 1; i < n; i++)'],
      answer: 0,
      why: 'i <= n runs n + 1 times. i < n runs exactly n times, one step per item.',
    },
    {
      code: ['int n = 4, sq = 0;', 'for (int i = 0; i < n; i++)', '  for (int j = 0; j < n; i++)', '    sq++;'],
      bad: 3,
      options: ['  for (int j = 0; j < n; j++)', '  for (int j = 0; j < i; i++)'],
      answer: 0,
      why: 'The inner loop must move j. Changing i means j never reaches n, so the n × n count breaks.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int n = 64, steps = 0;',
      '    while (n > 1) {',
      '        n = n / 2;',
      '        steps++;',
      '    }',
      '    printf("%d steps\\n", steps);',
      '    return 0;',
      '}',
    ],
    loopLine: 4,
    watch: ['n', 'steps'],
    task: 'Fill n, steps and T/F at every check.',
  },
};
export default short;
