import type { Short } from '../types';

const short: Short = {
  slug: 'writing-conditions',
  title: 'Writing conditions',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Gate open 6 to 22. What prints at {23}?',
      code: ['int hour = 23;', 'if (6 <= hour <= 22)', '    printf("Open");', 'else', '    printf("Closed");'],
      options: ['Open', 'Closed'],
      answer: 0,
      say: 'The hostel gate closes after 22. At 23, what prints?',
      cap: [[4.6, 'Open?! Watch why']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'One rule, {two questions}',
      pic: 'door',
      cards: [
        ['6 or later?', 'hour >= 6'],
        ['22 or earlier?', 'hour <= 22'],
        ['Both must be yes', '&&'],
      ],
      say: '6 to 22 hides two questions. 6 or later, and 22 or earlier?',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'C reads it {left to right}',
      code: ['int hour = 23;', 'if (6 <= hour <= 22)', '    printf("Open");', 'else', '    printf("Closed");'],
      steps: [
        { at: 0.4, ln: 1, vars: [{ n: 'hour', t: 'int', v: '23' }] },
        { at: 1, ln: 2 },
        { at: 1.6, check: ['6 <= 23', true] },
        { at: 6.2, check: ['1 <= 22', true] },
        { at: 9.6, ln: 3 },
        { at: 10.2, out: 'Open', mark: { ln: 2, s: 'bad' } },
      ],
      say: 'First, 6 less or equal 23 is true, which is 1. Then 1 less or equal 22, also true. Open!',
      cap: [
        [4.6, 'true became 1'],
        [11, 'Wrong! It is 23'],
      ],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Two questions, joined by {&&}',
      code: ['int hour = 23;', 'if (hour >= 6 && hour <= 22)', '    printf("Open");', 'else', '    printf("Closed");'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'hour', t: 'int', v: '23' }] },
        { at: 1.2, ln: 2, mark: { ln: 2, s: 'good' } },
        { at: 3, check: ['23 >= 6', true] },
        { at: 5.2, check: ['23 <= 22', false] },
        { at: 8.4, ln: 5, mark: null },
        { at: 9.2, out: 'Closed' },
      ],
      say: 'Write both questions in full, joined by and and. The second one is false, and and needs both true, so Closed.',
      cap: [[9.6, '&& needs both true']],
    },
    {
      kind: 'watch',
      d: 8,
      head: '{||} needs just one',
      code: ['int sunday = 0, fest = 1;', 'if (sunday || fest)', '    printf("No class");'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'sunday', t: 'int', v: '0' }, { n: 'fest', t: 'int', v: '1' }] },
        { at: 1.6, ln: 2, check: ['0 || 1', true] },
        { at: 5.6, ln: 3 },
        { at: 6.2, out: 'No class' },
      ],
      say: 'Or or needs just one true. fest is 1, non zero, so it is true.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`==`', 'compare (one = stores)'],
        ['`&&`', 'both must be true'],
        ['`||`', 'one true is enough'],
        ['`x >= a && x <= b`', 'a range check'],
      ],
      say: 'And and needs both, or or needs one, and a range needs two checks.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int temp = 38;', 'if (temp >= 35 and temp <= 40)', '    printf("Heat alert");'],
      bad: 2,
      options: ['if (temp >= 35 && temp <= 40)', 'if (35 <= temp <= 40)'],
      answer: 0,
      why: 'C uses && for and. And 35 <= temp <= 40 is the left-to-right trap: it is always true.',
      say: 'Bug hunt! This condition does not compile in C. Tap the right fix.',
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
    int hour = 23;
    if (hour >= 6 && hour <= 22)
        printf("Gate open\\n");
    else
        printf("Gate closed\\n");
    if (6 <= hour <= 22)
        printf("The wrong check says open!\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ['int balance = 50;', 'if (balance = 0)', '    printf("Recharge now");'],
      bad: 2,
      options: ['if (balance == 0)', 'if (balance =< 0)'],
      answer: 0,
      why: 'One = stores 0 in balance, and 0 counts as false. Two == compare.',
    },
    {
      code: ["char ans = 'n';", "if (ans == 'y' || 'Y')", '    printf("Booked");'],
      bad: 2,
      options: ["if (ans == 'y' || ans == 'Y')", "if (ans == 'y' || == 'Y')"],
      answer: 0,
      why: "'Y' alone is non-zero, so the condition is always true. Compare ans with each letter.",
    },
  ],
};
export default short;
