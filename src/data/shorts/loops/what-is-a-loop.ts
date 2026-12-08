import type { Short } from '../types';

const short: Short = {
  slug: 'what-is-a-loop',
  title: 'What is a loop?',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Print {1 to 100}. How many printf lines?',
      options: ['100 lines', '1, inside a loop'],
      answer: 1,
      say: 'Print 1 to 100. How many printf lines do you need?',
      cap: [[4.6, 'Just one. Watch how']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Every loop has {3 parts}',
      pic: 'flame',
      cards: [
        ['Start at diya 1', 'start: i = 1'],
        ['Any diya left?', 'condition: i <= 3'],
        ['Light it', 'the body'],
        ['Next diya', 'update: i++'],
      ],
      say: 'Diyas, one by one: start at 1, check if any are left, light, move on.',
    },
    {
      kind: 'watch',
      d: 16,
      head: 'Check, run, update, {repeat}',
      code: ['int i = 1;', 'while (i <= 3) {', '    printf("%d ", i);', '    i++;', '}', 'printf("Done");'],
      steps: [
        { at: 0.4, ln: 1, vars: [{ n: 'i', t: 'int', v: '1' }] },
        { at: 2.5, ln: 2, check: ['1 <= 3', true] },
        { at: 4.4, ln: 3, out: '1 ' },
        { at: 6.2, ln: 4, vars: [{ n: 'i', t: 'int', v: '2', s: 'hot' }] },
        { at: 7.9, ln: 2, check: ['2 <= 3', true] },
        { at: 8.4, ln: 3, out: '1 2 ' },
        { at: 8.9, ln: 4, vars: [{ n: 'i', t: 'int', v: '3', s: 'hot' }] },
        { at: 9.4, ln: 2, check: ['3 <= 3', true] },
        { at: 9.9, ln: 3, out: '1 2 3 ' },
        { at: 10.4, ln: 4, vars: [{ n: 'i', t: 'int', v: '4', s: 'hot' }] },
        { at: 11.2, ln: 2, check: ['4 <= 3', false] },
        { at: 13.8, ln: 6, out: '1 2 3 Done' },
      ],
      say: 'i starts at 1. The check is true, so it prints 1 and i becomes 2. Again for 2 and 3. At 4 the check is false, the loop ends.',
      cap: [[14.6, '3 rounds, 4 checks']],
    },
    {
      kind: 'watch',
      d: 7,
      head: 'Want 10? Change {one number}',
      code: ['int i = 1;', 'while (i <= 10) {', '    printf("%d ", i);', '    i++;', '}'],
      steps: [
        { at: 0.3, ln: 2, mark: { ln: 2, s: 'good' }, vars: [{ n: 'i', t: 'int', v: '1' }] },
        { at: 1.6, out: '1 2 3 ', vars: [{ n: 'i', t: 'int', v: '4' }] },
        { at: 2.6, out: '1 2 3 4 5 6 ', vars: [{ n: 'i', t: 'int', v: '7' }] },
        { at: 3.6, out: '1 2 3 4 5 6 7 8 9 10', vars: [{ n: 'i', t: 'int', v: '11' }] },
      ],
      say: 'Want 10 rounds, or 100? Change one number in the check.',
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Forget {i++}? It never ends',
      code: ['int i = 1;', 'while (i <= 3) {', '    printf("%d ", i);', '}'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'i', t: 'int', v: '1' }] },
        { at: 1, ln: 2, check: ['1 <= 3', true] },
        { at: 1.6, ln: 3, out: '1 ' },
        { at: 2.2, ln: 2 },
        { at: 2.6, ln: 3, out: '1 1 ' },
        { at: 3.2, ln: 2 },
        { at: 3.6, ln: 3, out: '1 1 1 ' },
        { at: 4.2, ln: 2 },
        { at: 4.6, ln: 3, out: '1 1 1 1 ' },
        { at: 5.4, out: '1 1 1 1 1 1 1 1 1 1' },
      ],
      say: 'Without i plus plus, i stays 1 forever. That is an infinite loop.',
      cap: [[6.4, 'i <= 3 is always true']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['start', 'set the counter once'],
        ['condition', 'checked before each round'],
        ['update', 'moves towards the end'],
        ['round', 'one run of the body'],
      ],
      say: 'Start once, check before every round, and update so the loop can end.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int n = 5;', 'while (n >= 1) {', '    printf("%d ", n);', '    n++;', '}'],
      bad: 4,
      options: ['    n--;', '    n = n;'],
      answer: 0,
      why: 'n++ moves n away from 1, so n >= 1 stays true forever. Count down with n--.',
      say: 'Bug hunt! This countdown never ends. Find the wrong line and tap the fix.',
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
    int i = 1;
    while (i <= 5) {
        printf("Diya %d lit\\n", i);
        i++;
    }
    printf("All diyas lit!\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ['int lap;', 'while (lap <= 4) {', '    printf("Lap %d ", lap);', '    lap++;', '}'],
      bad: 1,
      options: ['int lap = 1;', 'int lap++;'],
      answer: 0,
      why: 'lap starts with a garbage value, so the loop may run any number of times. Give the counter a start value.',
    },
    {
      code: ['int i = 0;', 'while (i <= 3) {', '    printf("Diya %d ", i);', '    i++;', '}', '// want Diya 1 to Diya 3'],
      bad: 1,
      options: ['int i = 1;', 'int i = 4;'],
      answer: 0,
      why: 'Starting at 0 lights an extra Diya 0. Start the counter at 1.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int i = 1;',
      '    while (i <= 4) {',
      '        printf("Diya %d\\n", i);',
      '        i++;',
      '    }',
      '    printf("All lit!\\n");',
      '    return 0;',
      '}',
    ],
    loopLine: 4,
    watch: ['i'],
    task: 'Fill i and T/F at every check.',
  },
};
export default short;
