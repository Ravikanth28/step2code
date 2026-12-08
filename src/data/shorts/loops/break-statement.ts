import type { Short } from '../types';

const K = ['1', '2', '3', '4', '5', '6'];

const short: Short = {
  slug: 'break-statement',
  title: 'break',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What does this {print}?',
      code: ['for (i = 1; i <= 5; i++) {', '  if (i == 3) break;', '  printf("%d ", i);', '}'],
      options: ['1 2', '1 2 4 5', '1 2 3'],
      answer: 0,
      say: 'The loop meets break at 3. What gets printed?',
      cap: [[4.6, 'break left the loop']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'It opened? {Stop trying}',
      pic: 'key',
      pic2: 'lock',
      cards: [
        ['Try key after key', 'loop'],
        ['Does this one open?', 'if'],
        ['Stop, skip the rest', 'break'],
      ],
      say: 'You try the keys one by one. Once the lock opens, you stop.',
      cap: [[6.4, 'break = stop the loop now']],
    },
    {
      kind: 'watch',
      d: 10,
      head: '{break} = leave now',
      code: ['for (int i = 1; i <= 5; i++) {', '  if (i == 3) break;', '  printf("%d ", i);', '}', 'printf("done");'],
      steps: [
        { at: 0.3, ln: 3, vars: [{ n: 'i', t: 'int', v: '1' }], out: '1 ' },
        { at: 1.6, ln: 3, vars: [{ n: 'i', t: 'int', v: '2' }], out: '1 2 ' },
        { at: 3.8, ln: 2, vars: [{ n: 'i', t: 'int', v: '3', s: 'hot' }], check: ['3 == 3', true] },
        { at: 6.2, ln: 5, check: null, out: '1 2 done' },
      ],
      say: 'i is 1, then 2, both printed. At 3, break jumps out of the loop, straight to done.',
      cap: [[8.2, '4 and 5 never run']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Search and {stop}',
      code: ['int key;', 'for (key = 1; key <= 6; key++) {', '  if (key == 4)', '    break;', '}', 'printf("Opened by key %d", key);'],
      steps: [
        { at: 0.3, ln: 3, arr: [{ name: 'keys', v: K, ptr: { key: 0 }, hl: [0], noIdx: true }], check: ['1 == 4', false] },
        { at: 0.9, ln: 3, arr: [{ name: 'keys', v: K, ptr: { key: 1 }, hl: [1], bad: [0], noIdx: true }], check: ['2 == 4', false] },
        { at: 1.6, ln: 3, arr: [{ name: 'keys', v: K, ptr: { key: 2 }, hl: [2], bad: [0, 1], noIdx: true }], check: ['3 == 4', false] },
        { at: 3.2, ln: 3, arr: [{ name: 'keys', v: K, ptr: { key: 3 }, hl: [3], bad: [0, 1, 2], noIdx: true }], check: ['4 == 4', true] },
        { at: 4.9, ln: 4, arr: [{ name: 'keys', v: K, ptr: { key: 3 }, ok: [3], bad: [0, 1, 2], noIdx: true }] },
        { at: 6.4, ln: 6, check: null, out: 'Opened by key 4' },
      ],
      say: 'Keys 1, 2 and 3 fail. Key 4 opens, so break runs. Keys 5 and 6 are never tried.',
      cap: [[9.6, 'Keys 5 and 6: never tried']],
    },
    {
      kind: 'watch',
      d: 9,
      head: '`while (1)` needs a {break}',
      code: ['int n = 0;', 'while (1) {', '  n = n + 4;', '  if (n > 10) break;', '}', 'printf("%d", n);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'n', t: 'int', v: '0' }] },
        { at: 1.0, ln: 4, vars: [{ n: 'n', t: 'int', v: '4', s: 'hot' }], check: ['4 > 10', false] },
        { at: 2.0, ln: 4, vars: [{ n: 'n', t: 'int', v: '8', s: 'hot' }], check: ['8 > 10', false] },
        { at: 3.0, ln: 4, vars: [{ n: 'n', t: 'int', v: '12', s: 'hot' }], check: ['12 > 10', true] },
        { at: 4.6, ln: 6, check: null, vars: [{ n: 'n', t: 'int', v: '12', s: 'good' }], out: '12' },
      ],
      say: 'while 1 is always true. Only break gets you out, here at 12.',
      cap: [[6.4, 'No break = runs forever']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {break}',
      lines: [
        ['`break;`', 'leave the loop now'],
        ['next line', 'the one after the loop'],
        ['`while (1)`', 'needs a break inside'],
      ],
      say: 'break leaves the loop at once, and while 1 needs one.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['int n = 0;', 'while (1) {', '  n = n + 5;', '  if (n > 20) continue;', '}', 'printf("%d", n);'],
      bad: 4,
      options: ['  if (n > 20) break;', '  if (n > 20) n = 0;'],
      answer: 0,
      why: 'continue only jumps to the next round. Only break can end a while (1) loop.',
      say: 'Bug hunt! This loop never ends. Find the wrong line and fix it.',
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
    int n;
    for (n = 50; n <= 100; n++) {
        if (n % 7 == 0)
            break;
    }
    printf("First multiple of 7 from 50: %d\\n", n);

    int total = 0;
    while (1) {
        total = total + 15;
        if (total > 100)
            break;
    }
    printf("Total went past 100 at %d\\n", total);
    return 0;
}`,
  },
  more: [
    {
      code: ['for (int i = 1; i <= 10; i++) {', '  if (i == 4) break;', '  printf("%d ", i);', '}'],
      bad: 2,
      options: ['  if (i == 5) break;', '  if (i == 4) continue;'],
      answer: 0,
      why: 'We want 1 2 3 4. break runs before the printf, so the round where it fires prints nothing: stop at 5.',
    },
    {
      code: ['int pos = 0;', 'for (int i = 1; i <= 6; i++) {', '  if (i * i > 10) pos = i;', '}', 'printf("%d", pos);'],
      bad: 3,
      options: ['  if (i * i > 10) { pos = i; break; }', '  if (i * i < 10) pos = i;'],
      answer: 0,
      why: 'We want the first i with i * i > 10, which is 4. Without break, later rounds overwrite pos with 5 and 6.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int p = 1;',
      '    for (int i = 1; i <= 6; i++) {',
      '        p = p * 2;',
      '        if (p > 10) break;',
      '    }',
      '    printf("%d\\n", p);',
      '    return 0;',
      '}',
    ],
    loopLine: 4,
    watch: ['i', 'p'],
    task: 'Fill i, p and T/F at every check. The table ends when break runs.',
  },
};
export default short;
