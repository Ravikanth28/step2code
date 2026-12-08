import type { Short } from '../types';

const B = ['2', '0', '3', '2', '4', '2', '3'];
const tally = (i: number, cnt: string[], box: number) => [
  { name: 'a', v: B, ptr: { i }, hl: [i] },
  { name: 'cnt', v: cnt, hl: [box] },
];
const R = ['4', '1', '3', '1', '4', '0'];
const seen = (i: number, v: string[], box: number, bad = false) => [
  { name: 'a', v: R, ptr: { i }, ...(bad ? { bad: [i] } : { hl: [i] }) },
  { name: 'seen', v, ...(bad ? { bad: [box] } : { hl: [box] }) },
];

const short: Short = {
  slug: 'hashing-count',
  title: 'Counting with hashing',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Ballot says {3}. `cnt[a[i]]++` adds 1 to?',
      options: ['cnt[3]', 'cnt[i]', 'a[3]'],
      answer: 0,
      say: 'This ballot says 3. Which box does the code add one to?',
      cap: [[4.6, 'The value is the index']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Class rep {election} tally',
      pic: 'checklist',
      pic2: 'hash',
      cards: [
        ['Ballot: candidate 3', 'value a[i] = 3'],
        ['One box per candidate', 'cnt[0] … cnt[4]'],
        ['Mark in box 3', 'cnt[3]++'],
        ['Votes for 3?', 'read cnt[3]'],
      ],
      say: 'Vote counting: one tally box per candidate, and each ballot adds a mark to its box.',
      cap: [[6.6, 'No searching needed']],
    },
    {
      kind: 'watch',
      d: 14,
      head: 'The value picks the {box}',
      code: ['int a[7] = {2, 0, 3, 2, 4, 2, 3};', 'int cnt[5] = {0};', 'for (int i = 0; i < 7; i++)', '  cnt[a[i]]++;', 'printf("2 got %d votes", cnt[2]);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: B }] },
        { at: 1.0, ln: 2, arr: [{ name: 'a', v: B }, { name: 'cnt', v: ['0', '0', '0', '0', '0'] }] },
        { at: 3.2, ln: 4, arr: tally(0, ['0', '0', '1', '0', '0'], 2) },
        { at: 5.3, ln: 4, arr: tally(1, ['1', '0', '1', '0', '0'], 0) },
        { at: 5.9, ln: 4, arr: tally(2, ['1', '0', '1', '1', '0'], 3) },
        { at: 6.6, ln: 4, arr: tally(3, ['1', '0', '2', '1', '0'], 2) },
        { at: 8.0, ln: 4, arr: tally(4, ['1', '0', '2', '1', '1'], 4) },
        { at: 8.7, ln: 4, arr: tally(5, ['1', '0', '3', '1', '1'], 2) },
        { at: 9.4, ln: 4, arr: tally(6, ['1', '0', '3', '2', '1'], 3) },
        { at: 10.6, ln: 5, arr: [{ name: 'a', v: B }, { name: 'cnt', v: ['1', '0', '3', '2', '1'], ok: [2] }], out: '2 got 3 votes' },
      ],
      say: 'All counters start at 0. Ballot 2 adds one to count of 2, then 0, 3, and 2 again. One step per ballot, no searching.',
      cap: [[11.4, 'O(1) per ballot']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'Read every {count}',
      code: ['int cnt[5] = {1, 0, 3, 2, 1};', 'for (int v = 0; v < 5; v++)', '  if (cnt[v] > 0)', '    printf("%d:%d ", v, cnt[v]);'],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'cnt', v: ['1', '0', '3', '2', '1'] }] },
        { at: 1.0, ln: 2, arr: [{ name: 'cnt', v: ['1', '0', '3', '2', '1'], ptr: { v: 0 } }] },
        { at: 1.6, ln: 4, out: '0:1' },
        { at: 2.2, ln: 3, arr: [{ name: 'cnt', v: ['1', '0', '3', '2', '1'], ptr: { v: 1 } }] },
        { at: 2.8, ln: 4, arr: [{ name: 'cnt', v: ['1', '0', '3', '2', '1'], ptr: { v: 2 } }], out: '0:1 2:3' },
        { at: 3.4, ln: 4, arr: [{ name: 'cnt', v: ['1', '0', '3', '2', '1'], ptr: { v: 3 } }], out: '0:1 2:3 3:2' },
        { at: 4.0, ln: 4, arr: [{ name: 'cnt', v: ['1', '0', '3', '2', '1'], ptr: { v: 4 } }], out: '0:1 2:3 3:2 4:1' },
        { at: 4.8, arr: [{ name: 'cnt', v: ['1', '0', '3', '2', '1'], ok: [2] }] },
      ],
      say: 'To see the result, walk the count array. Candidate 2 wins with 3 votes.',
      cap: [[5.6, 'Most votes: cnt[2]']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'First {repeat}? Use seen[]',
      code: [
        'int a[6] = {4, 1, 3, 1, 4, 0};',
        'int seen[5] = {0};',
        'for (int i = 0; i < 6; i++) {',
        '  if (seen[a[i]] == 1) {',
        '    printf("repeat: %d", a[i]); break;',
        '  }',
        '  seen[a[i]] = 1;',
        '}',
      ],
      steps: [
        { at: 0.3, ln: 1, arr: [{ name: 'a', v: R }, { name: 'seen', v: ['0', '0', '0', '0', '0'] }] },
        { at: 2.9, ln: 7, arr: seen(0, ['0', '0', '0', '0', '1'], 4) },
        { at: 3.9, ln: 7, arr: seen(1, ['0', '1', '0', '0', '1'], 1) },
        { at: 4.9, ln: 7, arr: seen(2, ['0', '1', '0', '1', '1'], 3) },
        { at: 6.1, ln: 4, arr: seen(3, ['0', '1', '0', '1', '1'], 1) },
        { at: 7.0, ln: 5, arr: seen(3, ['0', '1', '0', '1', '1'], 1, true), out: 'repeat: 1' },
      ],
      say: 'Same trick catches double voting. Mark each roll number as seen. Roll number 1 comes again: caught!',
      cap: [[8.6, 'seen[x] = 1 marks x']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {this}',
      lines: [
        ['`int cnt[5] = {0};`', 'all counters at 0'],
        ['`cnt[a[i]]++`', 'the value is the index'],
        ['`cnt[v]`', 'answer in O(1)'],
        ['values', 'small, never negative'],
      ],
      say: 'Counters start at 0, and the value itself is the index.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int a[7] = {2, 0, 3, 2, 4, 2, 3};', 'int cnt[5];', 'for (int i = 0; i < 7; i++)', '  cnt[a[i]]++;', 'printf("%d", cnt[2]);'],
      bad: 2,
      options: ['int cnt[5] = {0};', 'int cnt[7];'],
      answer: 0,
      why: 'A local array starts with garbage values, so the counts start wrong. = {0} sets every counter to 0.',
      say: 'Bug hunt! The vote counts come out as strange numbers. Fix the line.',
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
    int a[7] = {2, 0, 3, 2, 4, 2, 3};
    int cnt[5] = {0};
    for (int i = 0; i < 7; i++) {
        cnt[a[i]]++;
    }
    for (int v = 0; v < 5; v++) {
        printf("candidate %d: %d votes\\n", v, cnt[v]);
    }

    int roll[6] = {4, 1, 3, 1, 4, 0};
    int seen[5] = {0};
    for (int i = 0; i < 6; i++) {
        if (seen[roll[i]] == 1) {
            printf("roll %d voted twice\\n", roll[i]);
            break;
        }
        seen[roll[i]] = 1;
    }
    return 0;
}`,
  },
  more: [
    {
      code: ['int cnt[5] = {0};', 'for (int i = 0; i < 7; i++)', '  cnt[i]++;'],
      bad: 3,
      options: ['  cnt[a[i]]++;', '  a[cnt[i]]++;'],
      answer: 0,
      why: 'The value a[i] picks the box. cnt[i] only counts positions, not values.',
    },
    {
      code: ['int a[5] = {9, 4, 9, 0, 7};', 'int cnt[9] = {0};', 'for (int i = 0; i < 5; i++)', '  cnt[a[i]]++;'],
      bad: 2,
      options: ['int cnt[10] = {0};', 'int cnt[5] = {0};'],
      answer: 0,
      why: 'Values go up to 9, so we need boxes 0 to 9: that is 10 boxes. With 9 boxes, cnt[9] is outside the array.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a[7] = {2, 0, 3, 2, 4, 2, 3};',
      '    int cnt[5] = {0};',
      '    for (int i = 0; i < 7; i++) cnt[a[i]]++;',
      '    int win = 0;',
      '    for (int v = 1; v < 5; v++) {',
      '        if (cnt[v] > cnt[win]) win = v;',
      '    }',
      '    printf("winner: %d with %d votes\\n", win, cnt[win]);',
      '    return 0;',
      '}',
    ],
    loopLine: 7,
    watch: ['v', 'win'],
    task: 'Fill v, win and T/F at every check.',
  },
};
export default short;
