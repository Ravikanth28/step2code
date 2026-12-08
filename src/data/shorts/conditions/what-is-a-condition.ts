import type { Short } from '../types';

const short: Short = {
  slug: 'what-is-a-condition',
  title: 'What is a condition?',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Battery at {50}%. What prints?',
      code: ['int battery = 50;', 'if (battery < 20)', '    printf("Charge! ");', 'printf("Done");'],
      options: ['Charge! Done', 'Done', 'Nothing'],
      answer: 1,
      say: 'Battery is at 50. What does this program print?',
      cap: [[4.6, 'Only Done. Watch why']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A condition asks {yes or no}',
      pic: 'smartphone',
      cards: [
        ['Battery below 20?', 'battery < 20'],
        ['Yes', 'true, 1'],
        ['No', 'false, 0'],
      ],
      say: 'A condition is a yes or no question. True gives 1, false gives 0.',
      cap: [[5.8, 'C writes yes as 1, no as 0']],
    },
    {
      kind: 'memory',
      d: 10,
      head: 'Every condition gives {1 or 0}',
      rows: [
        { label: '15 < 20', cells: 1, note: 'true', vals: ['1'] },
        { label: '50 < 20', cells: 1, note: 'false', vals: ['0'] },
      ],
      foot: '1 means true, 0 means false',
      say: 'Every condition becomes a number. 15 less than 20 gives 1. 50 less than 20 gives 0.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'True: the {if block} runs',
      code: ['int battery = 15;', 'if (battery < 20)', '    printf("Charge! ");', 'printf("Done");'],
      steps: [
        { at: 0.4, ln: 1 },
        { at: 0.9, vars: [{ n: 'battery', t: 'int', v: '15' }] },
        { at: 2.6, ln: 2 },
        { at: 4.2, check: ['15 < 20', true] },
        { at: 6.2, ln: 3 },
        { at: 7.2, out: 'Charge! ' },
        { at: 9.6, ln: 4 },
        { at: 11, out: 'Charge! Done' },
      ],
      say: 'Now battery is 15. Is 15 less than 20? Yes, so the if block runs. Then the program goes on and prints Done.',
      cap: [[7.6, 'TRUE: the block runs']],
    },
    {
      kind: 'watch',
      d: 9,
      head: 'False: the block is {skipped}',
      code: ['int battery = 50;', 'if (battery < 20)', '    printf("Charge! ");', 'printf("Done");'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'battery', t: 'int', v: '50' }] },
        { at: 1.4, ln: 2 },
        { at: 2.6, check: ['50 < 20', false] },
        { at: 5.4, ln: 4 },
        { at: 6.6, out: 'Done' },
      ],
      say: 'At 50, the answer is no, false. The if block is skipped, and only Done prints.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`if (cond)`', 'asks the question'],
        ['true (1)', 'the block runs'],
        ['false (0)', 'the block is skipped'],
        ['after the if', 'the code goes on'],
      ],
      say: 'True runs the block, false skips it, and then the program goes on.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int battery = 15;', 'if battery < 20', '    printf("Charge!");'],
      bad: 2,
      options: ['if (battery < 20)', 'if [battery < 20]'],
      answer: 0,
      why: 'In C the condition always goes inside round brackets: if (condition).',
      say: 'Bug hunt! This if does not compile. Find the wrong line and tap the fix.',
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
    int battery = 15;
    printf("Battery: %d\\n", battery);
    if (battery < 20) {
        printf("Low battery! Please charge.\\n");
    }
    printf("Done\\n");
    return 0;
}`,
  },
  more: [
    {
      code: ['int lives = 0;', 'If (lives == 0)', '    printf("Game over");'],
      bad: 2,
      options: ['if (lives == 0)', 'IF (lives == 0)'],
      answer: 0,
      why: 'C keywords are lowercase. If with a capital I is not the keyword if.',
    },
    {
      code: ['int seat = 12;', 'if (seat = 40)', '    printf("Window seat");'],
      bad: 2,
      options: ['if (seat == 40)', 'if (seat =! 40)'],
      answer: 0,
      why: 'One = stores 40 in seat, and 40 is non-zero, so it is always true. Two == compare.',
    },
  ],
};
export default short;
