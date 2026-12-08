import type { Short } from '../types';

const short: Short = {
  slug: 'if-else',
  title: 'if and if-else',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: '{0} seats left. What does the app say?',
      code: ['int seats = 0;', 'if (seats > 0)', '    printf("Booked");', 'else', '    printf("Housefull");'],
      options: ['Booked', 'Housefull', 'Both'],
      answer: 1,
      say: 'The movie has 0 seats left. What does this print?',
      cap: [[4.6, 'One road only. Watch']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Two roads, {one} is taken',
      pic: 'clapperboard',
      pic2: 'ticket',
      cards: [
        ['Any seats left?', 'if (seats > 0)'],
        ['Yes: book it', 'the if block'],
        ['No: Housefull', 'the else block'],
      ],
      say: 'If seats are left, the ticket is booked, else the show is Housefull.',
      cap: [[6, 'Never both']],
    },
    {
      kind: 'watch',
      d: 12,
      head: 'True: the {if} road',
      code: ['int seats = 3;', 'if (seats > 0)', '    printf("Booked");', 'else', '    printf("Housefull");'],
      steps: [
        { at: 0.4, ln: 1 },
        { at: 0.9, vars: [{ n: 'seats', t: 'int', v: '3' }] },
        { at: 2.2, ln: 2 },
        { at: 3.8, check: ['3 > 0', true] },
        { at: 5.6, ln: 3 },
        { at: 7, out: 'Booked' },
        { at: 8.6, ln: null },
      ],
      say: 'seats is 3. Is 3 greater than 0? True, so the if block prints Booked, and the else block is skipped.',
      cap: [[8.8, 'else is skipped']],
    },
    {
      kind: 'watch',
      d: 10,
      head: 'False: the {else} road',
      code: ['int seats = 0;', 'if (seats > 0)', '    printf("Booked");', 'else', '    printf("Housefull");'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'seats', t: 'int', v: '0' }] },
        { at: 1.8, ln: 2 },
        { at: 3.6, check: ['0 > 0', false] },
        { at: 6.2, ln: 5 },
        { at: 7.6, out: 'Housefull' },
      ],
      say: 'seats is 0. 0 greater than 0 is false, so C jumps to the else block. Housefull.',
    },
    {
      kind: 'watch',
      d: 9,
      head: 'Many lines? Use {braces}',
      code: ['int seats = 0;', 'if (seats > 0)', '    printf("Booked ");', '    printf("Enjoy!");'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'seats', t: 'int', v: '0' }] },
        { at: 1.5, ln: 2, check: ['0 > 0', false] },
        { at: 4.6, ln: 4, mark: { ln: 4, s: 'bad' } },
        { at: 6.2, out: 'Enjoy!' },
      ],
      say: 'Careful! Without braces, only one line belongs to the if. So Enjoy prints anyway.',
      cap: [[7.2, 'Wrap both lines in braces']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`if (c) A else B`', 'exactly one runs'],
        ['`else`', 'never has a condition'],
        ['no braces', 'only one line obeys'],
        ['`if (c);`', 'bug: an empty if'],
      ],
      say: 'Exactly one road runs, else has no condition, and use braces for many lines.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['int seats = 0;', 'if (seats > 0);', '    printf("Booked");'],
      bad: 2,
      options: ['if (seats > 0)', 'if (seats > 0) else'],
      answer: 0,
      why: 'The ; ends the if right there, so printf always runs. Remove it.',
      say: 'Bug hunt! No seats, yet it prints Booked. Find the wrong line.',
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
    int seats = 0;
    if (seats > 0) {
        printf("Ticket booked\\n");
        printf("Enjoy the movie!\\n");
    } else {
        printf("Housefull\\n");
    }
    printf("Thank you\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ['int n = 7;', 'if (n % 2 == 0)', '    printf("Even");', 'else (n % 2 == 1)', '    printf("Odd");'],
      bad: 4,
      options: ['else', 'elseif (n % 2 == 1)'],
      answer: 0,
      why: 'else already means "otherwise", so it never takes a condition.',
    },
    {
      code: ['int pf = 6;', 'if (pf % 2 = 0)', '    printf("East side");', 'else', '    printf("West side");'],
      bad: 2,
      options: ['if (pf % 2 == 0)', 'if (pf % 2 => 0)'],
      answer: 0,
      why: 'A single = tries to store a value and does not compile here. To compare, use ==.',
    },
  ],
};
export default short;
