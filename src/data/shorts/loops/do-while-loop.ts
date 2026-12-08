import type { Short } from '../types';

const short: Short = {
  slug: 'do-while-loop',
  title: 'do-while loop',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'The check is {false}. Does it ring?',
      code: ['int rings = 3;', 'do {', '    printf("Ring! ");', '    rings++;', '} while (rings < 3);'],
      options: ['Ring!', 'Nothing'],
      answer: 0,
      say: 'The check is false from the start. Does the alarm still ring?',
      cap: [[4.6, 'Yes, once! Watch why']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Do first, {check} after',
      pic: 'bell',
      cards: [
        ['Alarm rings', 'do: the body'],
        ['Ring again?', 'while (rings < 3);'],
        ['Always rings once', 'at least 1 round'],
      ],
      say: 'The alarm rings first, then checks whether to ring again. That is do while.',
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Run, {then} check',
      code: ['int rings = 0;', 'do {', '    printf("Ring! ");', '    rings++;', '} while (rings < 3);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'rings', t: 'int', v: '0' }] },
        { at: 1.4, ln: 2 },
        { at: 3, ln: 3, out: 'Ring! ' },
        { at: 4.3, ln: 4, vars: [{ n: 'rings', t: 'int', v: '1', s: 'hot' }] },
        { at: 6.8, ln: 5, check: ['1 < 3', true] },
        { at: 9, ln: 3, out: 'Ring! Ring! ' },
        { at: 9.4, ln: 4, vars: [{ n: 'rings', t: 'int', v: '2', s: 'hot' }] },
        { at: 9.8, ln: 5, check: ['2 < 3', true] },
        { at: 10.3, ln: 3, out: 'Ring! Ring! Ring! ' },
        { at: 10.7, ln: 4, vars: [{ n: 'rings', t: 'int', v: '3', s: 'hot' }] },
        { at: 11.2, ln: 5, check: ['3 < 3', false] },
      ],
      say: 'No check at the top. It rings, rings becomes 1, and then the bottom check, 1 less than 3, says go again. At 3, it stops.',
      cap: [[12.4, 'The check is at the bottom']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'False at once? {Still once}',
      code: ['int rings = 3;', 'do {', '    printf("Ring! ");', '    rings++;', '} while (rings < 3);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'rings', t: 'int', v: '3' }] },
        { at: 1.8, ln: 3 },
        { at: 3.2, out: 'Ring! ' },
        { at: 4.2, ln: 4, vars: [{ n: 'rings', t: 'int', v: '4', s: 'hot' }] },
        { at: 6, ln: 5, check: ['4 < 3', false] },
      ],
      say: 'The body runs before any check, so it rings once. Only then, 4 less than 3 is false.',
    },
    {
      kind: 'watch',
      d: 8,
      head: '{while} would ring 0 times',
      code: ['int rings = 3;', 'while (rings < 3) {', '    printf("Ring! ");', '    rings++;', '}', 'printf("Silent");'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'rings', t: 'int', v: '3' }] },
        { at: 1.5, ln: 2, check: ['3 < 3', false] },
        { at: 4.2, ln: 6 },
        { at: 4.8, out: 'Silent' },
      ],
      say: 'A while loop checks first, so with the same start it never rings.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`do`', 'run the body first'],
        ['`while (c);`', 'then check'],
        ['at least once', 'even if c is false'],
        ['`;`', 'needed after while ( )'],
      ],
      say: 'Body first, check after, at least once, and a semicolon at the end.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int rings = 0;', 'do {', '    printf("Ring! ");', '    rings++;', '} while (rings < 3)'],
      bad: 5,
      options: ['} while (rings < 3);', '} while (rings < 3) do'],
      answer: 0,
      why: 'do-while is the only loop that must end with a semicolon after while ( ).',
      say: 'Bug hunt! This loop does not compile. Find the line and tap the fix.',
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
    int rings = 0;
    do {
        rings++;
        printf("Ring %d!\\n", rings);
    } while (rings < 3);
    printf("Okay, I am up!\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ['int tries = 0;', 'do (tries < 3) {', '    tries++;', '} while (tries < 3);'],
      bad: 2,
      options: ['do {', 'do while {'],
      answer: 0,
      why: 'do takes no condition. The condition goes only at the end, after while.',
    },
    {
      code: ['int vol = 10;', 'do {', '    vol -= 2;', '} while (vol < 0);', 'printf("%d", vol);', '// want vol to reach 0'],
      bad: 4,
      options: ['} while (vol > 0);', '} while (vol < 0)'],
      answer: 0,
      why: 'Keep going while vol > 0. With vol < 0 the check is false at once, so it stops after one round at 8.',
    },
  ],
  trace: {
    lines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int rings = 0;',
      '    do {',
      '        printf("Ring %d\\n", rings + 1);',
      '        rings++;',
      '    } while (rings < 4);',
      '    printf("Awake!\\n");',
      '    return 0;',
      '}',
    ],
    loopLine: 7,
    watch: ['rings'],
    task: 'Fill rings and T/F at every check (the check is at the bottom).',
  },
};
export default short;
