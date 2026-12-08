import type { Short } from '../types';

const short: Short = {
  slug: 'continue-statement',
  title: 'continue',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What does this {print}?',
      code: ['for (i = 1; i <= 5; i++) {', '  if (i == 3) continue;', '  printf("%d ", i);', '}'],
      options: ['1 2', '1 2 4 5', '3'],
      answer: 1,
      say: 'This time it is continue at 3. What gets printed?',
      cap: [[4.6, 'Only 3 was skipped']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Bus pass? {Skip} the ticket',
      pic: 'bus',
      pic2: 'id-card',
      cards: [
        ['Every passenger', 'loop'],
        ['Has a bus pass?', 'if'],
        ['Move to the next one', 'continue'],
        ['Others get a ticket', 'rest of the round'],
      ],
      say: 'The conductor skips pass holders and gives everyone else a ticket.',
      cap: [[6.4, 'Skip one, not the whole bus']],
    },
    {
      kind: 'watch',
      d: 12,
      head: '{continue} = skip this round',
      code: ['for (int i = 1; i <= 5; i++) {', '  if (i == 3) continue;', '  printf("%d ", i);', '}'],
      steps: [
        { at: 0.2, ln: 3, vars: [{ n: 'i', t: 'int', v: '1' }], out: '1 ' },
        { at: 0.9, ln: 3, vars: [{ n: 'i', t: 'int', v: '2' }], out: '1 2 ' },
        { at: 2.4, ln: 2, vars: [{ n: 'i', t: 'int', v: '3', s: 'hot' }], check: ['3 == 3', true] },
        { at: 6.4, ln: 1, check: null, vars: [{ n: 'i', t: 'int', v: '4', s: 'hot' }] },
        { at: 8.4, ln: 3, vars: [{ n: 'i', t: 'int', v: '4' }], out: '1 2 4 ' },
        { at: 9.4, ln: 3, vars: [{ n: 'i', t: 'int', v: '5' }], out: '1 2 4 5 ' },
      ],
      say: '1 and 2 print. At 3, continue skips the printf and jumps to i plus plus. Then 4 and 5 print.',
      cap: [[10.6, 'Only 3 is skipped']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Skip the {multiples of 3}',
      code: ['for (int i = 1; i <= 8; i++) {', '  if (i % 3 == 0)', '    continue;', '  printf("%d ", i);', '}'],
      steps: [
        { at: 0.3, ln: 4, vars: [{ n: 'i', t: 'int', v: '1' }], out: '1 ' },
        { at: 0.8, ln: 4, vars: [{ n: 'i', t: 'int', v: '2' }], out: '1 2 ' },
        { at: 1.6, ln: 3, vars: [{ n: 'i', t: 'int', v: '3', s: 'hot' }], check: ['3 % 3 == 0', true] },
        { at: 2.4, ln: 4, vars: [{ n: 'i', t: 'int', v: '4' }], check: null, out: '1 2 4 ' },
        { at: 2.9, ln: 4, vars: [{ n: 'i', t: 'int', v: '5' }], out: '1 2 4 5 ' },
        { at: 3.6, ln: 3, vars: [{ n: 'i', t: 'int', v: '6', s: 'hot' }], check: ['6 % 3 == 0', true] },
        { at: 4.6, ln: 4, vars: [{ n: 'i', t: 'int', v: '7' }], check: null, out: '1 2 4 5 7 ' },
        { at: 5.2, ln: 4, vars: [{ n: 'i', t: 'int', v: '8' }], out: '1 2 4 5 7 8 ' },
      ],
      say: 'Skip every multiple of 3. 3 and 6 hit continue, so they never reach printf.',
      cap: [[6.5, '3 and 6: skipped']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'In `while`, update {first}',
      code: ['int i = 0;', 'while (i < 5) {', '  i++;', '  if (i == 3) continue;', '  printf("%d ", i);', '}'],
      steps: [
        { at: 0.3, ln: 3, mark: { ln: 3, s: 'good' }, vars: [{ n: 'i', t: 'int', v: '1' }] },
        { at: 1.0, ln: 5, out: '1 ' },
        { at: 1.6, ln: 5, vars: [{ n: 'i', t: 'int', v: '2' }], out: '1 2 ' },
        { at: 2.4, ln: 4, vars: [{ n: 'i', t: 'int', v: '3', s: 'hot' }], check: ['3 == 3', true] },
        { at: 3.4, ln: 2, check: null },
        { at: 4.2, ln: 5, vars: [{ n: 'i', t: 'int', v: '4' }], out: '1 2 4 ' },
        { at: 5.0, ln: 5, vars: [{ n: 'i', t: 'int', v: '5' }], out: '1 2 4 5 ' },
      ],
      say: 'In a while loop, do i plus plus before continue, or the loop never ends.',
      cap: [[7.6, 'Update first, then continue']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'break vs {continue}',
      lines: [
        ['`break;`', 'leave the whole loop'],
        ['`continue;`', 'skip to the next round'],
        ['in a `for`', '`i++` still runs'],
      ],
      say: 'break leaves the loop. continue only skips this one round.',
    },
    {
      kind: 'bug',
      d: 11,
      code: ['int i = 1;', 'while (i <= 5) {', '  if (i == 3) continue;', '  printf("%d ", i);', '  i++;', '}'],
      bad: 3,
      options: ['  if (i == 3) { i++; continue; }', '  if (i == 3) break;'],
      answer: 0,
      why: 'continue jumps to the check and skips the i++ below, so i stays 3 forever. Update i before continue.',
      say: 'Bug hunt! This prints 1 2, then hangs forever. Find the wrong line.',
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
    int m, sum = 0, valid = 0;
    printf("Enter 5 marks:\\n");
    for (int i = 1; i <= 5; i++) {
        scanf("%d", &m);
        if (m < 0 || m > 100) {
            printf("Skipping %d\\n", m);
            continue;
        }
        sum += m;
        valid++;
    }
    printf("Valid marks: %d, total: %d\\n", valid, sum);
    return 0;
}`,
    input: '78 -4 65 120 90',
  },
  more: [
    {
      code: ['for (int i = 1; i <= 5; i++) {', '  if (i % 2 == 0) break;', '  printf("%d ", i);', '}'],
      bad: 2,
      options: ['  if (i % 2 == 0) continue;', '  if (i % 2 == 1) break;'],
      answer: 0,
      why: 'We want the odd numbers 1 3 5. break stops the whole loop at 2; continue skips only the even rounds.',
    },
    {
      code: ['int s = 0;', 'for (int i = -2; i <= 3; i++) {', '  if (i < 0) break;', '  s += i;', '}'],
      bad: 3,
      options: ['  if (i < 0) continue;', '  if (i > 0) continue;'],
      answer: 0,
      why: 'At i = -2, break ends the loop before anything is added. continue skips just the negative rounds, so s = 6.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int s = 0;',
      '    for (int i = 1; i <= 5; i++) {',
      '        if (i % 2 == 0) continue;',
      '        s += i;',
      '    }',
      '    printf("%d\\n", s);',
      '    return 0;',
      '}',
    ],
    loopLine: 4,
    watch: ['i', 's'],
    task: 'Fill i, s and T/F at every check.',
  },
};
export default short;
