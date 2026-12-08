import type { ArrBox, Short } from '../types';

const CODE = ['int bal = 100, rides = 0;', 'while (bal >= 30) {', '    bal -= 30;', '    rides++;', '}', 'printf("%d %d", rides, bal);'];
const BAL = ['100', '70', '40', '10'];
const RIDES = ['0', '1', '2', '3'];
const TF = ['T', 'T', 'T', 'F'];
/** the trace table after `rows` checks, drawn sideways: one box per check */
const table = (rows: number): ArrBox[] => {
  const last = rows - 1;
  const tf = TF.slice(0, rows);
  return [
    { name: 'bal', v: BAL.slice(0, rows), hl: [last], noIdx: true },
    { name: 'rides', v: RIDES.slice(0, rows), hl: [last], noIdx: true },
    { name: 'check', v: tf, ok: tf.flatMap((x, i) => (x === 'T' ? [i] : [])), bad: tf.flatMap((x, i) => (x === 'F' ? [i] : [])), noIdx: true },
  ];
};

const short: Short = {
  slug: 'tracing-loops',
  title: 'Tracing a loop',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Metro card {₹100}, ₹30 a ride. What prints?',
      code: CODE,
      options: ['3 10', '4 -20', '3 40'],
      answer: 0,
      say: 'Metro card has 100, each ride costs 30. What prints?',
      cap: [[4.6, 'Trace it to be sure']],
    },
    {
      kind: 'story',
      d: 7,
      head: 'Trace = {one row} per check',
      pic: 'notebook-pen',
      cards: [
        ['Each check', 'one row'],
        ['bal, rides', 'the columns'],
        ['Enough for a ride?', 'T or F'],
        ['The last row', 'always F'],
      ],
      say: "A trace table is the loop's diary: one row at every check.",
    },
    {
      kind: 'watch',
      d: 15,
      head: 'Fill the table, {row by row}',
      code: CODE,
      steps: [
        { at: 0.3, ln: 1 },
        { at: 1.4, ln: 2 },
        { at: 3.2, arr: table(1), check: ['100 >= 30', true] },
        { at: 4.8, ln: 3 },
        { at: 5.3, ln: 4 },
        { at: 6, ln: 2, arr: table(2), check: ['70 >= 30', true] },
        { at: 7.6, ln: 4 },
        { at: 8.3, ln: 2, arr: table(3), check: ['40 >= 30', true] },
        { at: 9.9, ln: 4 },
        { at: 10.6, ln: 2, arr: table(4), check: ['10 >= 30', false] },
        { at: 13.4, ln: 6 },
        { at: 14, out: '3 10' },
      ],
      say: 'At each check, write a row. 100 and 0, true. 70 and 1, true. 40 and 2, true. 10 and 3, false, so stop.',
    },
    {
      kind: 'memory',
      d: 9,
      head: 'The finished {table}',
      rows: [
        { label: 'check 1', cells: 3, vals: ['100', '0', 'T'], note: 'round 1' },
        { label: 'check 2', cells: 3, vals: ['70', '1', 'T'], note: 'round 2' },
        { label: 'check 3', cells: 3, vals: ['40', '2', 'T'], note: 'round 3' },
        { label: 'check 4', cells: 3, vals: ['10', '3', 'F'], note: 'stop' },
      ],
      foot: 'bal · rides · T/F',
      say: '4 rows, but only 3 rounds. The false row holds the values after the loop.',
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Trace catches the {order} bug',
      code: ['int t = 1;', 'while (t <= 3) {', '    t++;', '    printf("Token %d ", t);', '}'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 't', t: 'int', v: '1' }] },
        { at: 1, ln: 2, check: ['1 <= 3', true] },
        { at: 1.8, ln: 3, vars: [{ n: 't', t: 'int', v: '2', s: 'hot' }] },
        { at: 2.6, ln: 4, out: 'Token 2 ' },
        { at: 3.6, ln: 2, check: ['2 <= 3', true] },
        { at: 4, ln: 3, vars: [{ n: 't', t: 'int', v: '3', s: 'hot' }] },
        { at: 4.4, ln: 4, out: 'Token 2 Token 3 ' },
        { at: 5, ln: 2, check: ['3 <= 3', true] },
        { at: 5.4, ln: 3, vars: [{ n: 't', t: 'int', v: '4', s: 'hot' }] },
        { at: 5.8, ln: 4, out: 'Token 2 Token 3 Token 4 ' },
        { at: 6.6, ln: 2, check: ['4 <= 3', false], mark: { ln: 3, s: 'bad' } },
      ],
      say: 'Here t goes up before printing, so token 1 is skipped and token 4 is called!',
      cap: [[7.4, 'Print first, then t++']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['one row', 'at every check'],
        ['T', 'run the body, next row'],
        ['F', 'stop: values after loop'],
        ['rounds', 'rows − 1'],
      ],
      say: 'Each check is a row. Rounds are always rows minus 1.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int bal = 90, rides = 0;', 'while (bal > 30) {', '    bal -= 30;', '    rides++;', '}', 'printf("%d", rides); // want 3'],
      bad: 2,
      options: ['while (bal >= 30) {', 'while (bal < 30) {'],
      answer: 0,
      why: 'With 30 left, one more ride is possible. > skips that row, >= includes it.',
      say: 'Bug hunt! A 90 rupee card should give 3 rides. Trace it, then tap the fix.',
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
    int bal = 100, rides = 0;
    while (bal >= 30) {
        printf("check: bal=%d rides=%d T\\n", bal, rides);
        bal -= 30;
        rides++;
    }
    printf("check: bal=%d rides=%d F\\n", bal, rides);
    printf("Rides: %d, left: Rs %d\\n", rides, bal);
    return 0;
}`,
  },
  more: [
    {
      code: ['int p = 0;', 'for (int i = 1; i <= 4; i++)', '    p = p * 2;', 'printf("%d", p); // want 16'],
      bad: 1,
      options: ['int p = 1;', 'int p = 2;'],
      answer: 0,
      why: 'A trace shows p stuck at 0, because 0 * 2 is 0. Start a product at 1.',
    },
    {
      code: ['// count 2, 4, 6, 8, 10', 'int n = 0;', 'for (int i = 2; i < 10; i += 2)', '    n++;'],
      bad: 3,
      options: ['for (int i = 2; i <= 10; i += 2)', 'for (int i = 2; i < 10; i++)'],
      answer: 0,
      why: 'i goes 2, 4, 6, 8, and at 10 the check i < 10 is false: only 4 rounds. <= 10 gives the 5th.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int bal = 150, rides = 0;',
      '    while (bal >= 40) {',
      '        bal -= 40;',
      '        rides++;',
      '    }',
      '    printf("Rides: %d, left: %d\\n", rides, bal);',
      '    return 0;',
      '}',
    ],
    loopLine: 4,
    watch: ['bal', 'rides'],
    task: 'Fill bal, rides and T/F at every check.',
  },
};
export default short;
