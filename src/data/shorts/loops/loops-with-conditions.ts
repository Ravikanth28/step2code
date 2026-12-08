import type { Short } from '../types';

const short: Short = {
  slug: 'loops-with-conditions',
  title: 'Loops with conditions',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What is {c} after the loop?',
      code: ['int c = 0;', 'for (int i = 1; i <= 9; i++)', '  if (i % 3 == 0) c++;'],
      options: ['3', '9', '0'],
      answer: 0,
      say: 'c goes up only when the if is true. What is c?',
      cap: [[4.6, 'Only 3, 6 and 9 pass']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'The fest gate {checks all}',
      pic: 'users',
      pic2: 'checklist',
      cards: [
        ['Every student in line', 'loop'],
        ['Has a fest pass?', 'if'],
        ['A tick on the tally', 'count++'],
      ],
      say: 'The guard checks every student, but ticks only those with a pass.',
      cap: [[6, 'Loop visits, if picks']],
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Count the {multiples of 3}',
      code: ['int c = 0;', 'for (int i = 1; i <= 9; i++) {', '  if (i % 3 == 0)', '    c++;', '}', 'printf("%d", c);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'c', t: 'int', v: '0' }] },
        { at: 2.3, ln: 3, vars: [{ n: 'i', t: 'int', v: '1' }, { n: 'c', t: 'int', v: '0' }], check: ['1 % 3 == 0', false] },
        { at: 3.3, ln: 3, vars: [{ n: 'i', t: 'int', v: '2' }, { n: 'c', t: 'int', v: '0' }], check: ['2 % 3 == 0', false] },
        { at: 4.9, ln: 3, vars: [{ n: 'i', t: 'int', v: '3' }, { n: 'c', t: 'int', v: '0' }], check: ['3 % 3 == 0', true] },
        { at: 6.4, ln: 4, vars: [{ n: 'i', t: 'int', v: '3' }, { n: 'c', t: 'int', v: '1', s: 'hot' }] },
        { at: 8.3, ln: 4, vars: [{ n: 'i', t: 'int', v: '6' }, { n: 'c', t: 'int', v: '2', s: 'hot' }], check: ['6 % 3 == 0', true] },
        { at: 9.0, ln: 4, vars: [{ n: 'i', t: 'int', v: '9' }, { n: 'c', t: 'int', v: '3', s: 'hot' }], check: ['9 % 3 == 0', true] },
        { at: 10.4, ln: 6, check: null, vars: [{ n: 'c', t: 'int', v: '3', s: 'good' }], out: '3' },
      ],
      say: 'c starts at 0. 1 and 2 fail the check, 3 passes, so c becomes 1. 6 and 9 pass too, c ends at 3.',
      cap: [[12, 'c++ only when TRUE']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Add only the {even} ones',
      code: ['int s = 0;', 'for (int i = 1; i <= 6; i++) {', '  if (i % 2 == 0)', '    s += i;', '}', 'printf("%d", s);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 's', t: 'int', v: '0' }] },
        { at: 2.3, ln: 3, vars: [{ n: 'i', t: 'int', v: '1' }, { n: 's', t: 'int', v: '0' }], check: ['1 % 2 == 0', false] },
        { at: 4.4, ln: 4, vars: [{ n: 'i', t: 'int', v: '2' }, { n: 's', t: 'int', v: '2', s: 'hot' }], check: ['2 % 2 == 0', true] },
        { at: 5.0, ln: 4, vars: [{ n: 'i', t: 'int', v: '4' }, { n: 's', t: 'int', v: '6', s: 'hot' }], check: ['4 % 2 == 0', true] },
        { at: 5.8, ln: 4, vars: [{ n: 'i', t: 'int', v: '6' }, { n: 's', t: 'int', v: '12', s: 'hot' }], check: ['6 % 2 == 0', true] },
        { at: 7.0, ln: 6, check: null, vars: [{ n: 's', t: 'int', v: '12', s: 'good' }], out: '12' },
      ],
      say: 'Same shape, new job. Add only the even numbers, 2, 4 and 6, to get 12.',
      cap: [[8, 's += i only when TRUE']],
    },
    {
      kind: 'watch',
      d: 6,
      head: 'With else, {every} round prints',
      code: ['for (int i = 1; i <= 5; i++) {', '  if (i % 2 == 0) printf("E");', '  else printf("O");', '}'],
      steps: [
        { at: 0.3, ln: 3, vars: [{ n: 'i', t: 'int', v: '1' }], out: 'O' },
        { at: 1.3, ln: 2, vars: [{ n: 'i', t: 'int', v: '2' }], out: 'OE' },
        { at: 2.1, ln: 3, vars: [{ n: 'i', t: 'int', v: '3' }], out: 'OEO' },
        { at: 2.9, ln: 2, vars: [{ n: 'i', t: 'int', v: '4' }], out: 'OEOE' },
        { at: 3.7, ln: 3, vars: [{ n: 'i', t: 'int', v: '5' }], out: 'OEOEO' },
      ],
      say: 'With else, every round prints, O for odd, E for even.',
      cap: [[4.6, 'else catches the rest']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Loop + if {patterns}',
      lines: [
        ['`if (ok) c++;`', 'count it'],
        ['`if (ok) s += i;`', 'add it'],
        ['`c = 0;` `s = 0;`', 'before the loop'],
      ],
      say: 'Plus plus counts, plus equals adds, and both start at 0.',
    },
    {
      kind: 'bug',
      d: 11,
      code: ['int c = 0;', 'for (int i = 1; i <= 6; i++)', '  if (i % 2 == 0);', '    c++;', 'printf("%d", c);'],
      bad: 3,
      options: ['  if (i % 2 == 0)', '  if (i % 2 = 0);'],
      answer: 0,
      why: 'The ; after the if is an empty statement, so c++ runs every round and c becomes 6.',
      say: 'Bug hunt! This should print 3 but prints 6. Find the wrong line.',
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
    int count = 0, sum = 0;
    for (int i = 1; i <= 20; i++) {
        if (i % 3 == 0)
            count++;
        if (i % 2 == 0)
            sum += i;
    }
    printf("Multiples of 3: %d\\n", count);
    printf("Sum of evens: %d\\n", sum);
    return 0;
}`,
  },
  more: [
    {
      code: ['int c;', 'for (int i = 1; i <= 6; i++)', '  if (i % 2 == 0) c++;', 'printf("%d", c);'],
      bad: 1,
      options: ['int c = 0;', 'int c = 1;'],
      answer: 0,
      why: 'A counter must start at 0. Without = 0 it starts with a garbage value.',
    },
    {
      code: ['int s = 0;', 'for (int i = 1; i <= 6; i++)', '  if (i % 2 = 0) s += i;', 'printf("%d", s);'],
      bad: 3,
      options: ['  if (i % 2 == 0) s += i;', '  if (i / 2 == 0) s += i;'],
      answer: 0,
      why: 'One = tries to store a value, which is an error here. To compare, use ==.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int c = 0;',
      '    for (int i = 1; i <= 5; i++) {',
      '        if (i % 2 == 1)',
      '            c++;',
      '    }',
      '    printf("%d\\n", c);',
      '    return 0;',
      '}',
    ],
    loopLine: 4,
    watch: ['i', 'c'],
    task: 'Fill i, c and T/F at every check.',
  },
};
export default short;
