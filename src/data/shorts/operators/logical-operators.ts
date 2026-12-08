import type { Short } from '../types';

const short: Short = {
  slug: 'logical-operators',
  title: 'Logical operators',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What does `5 > 3 && 2 > 4` give?',
      options: ['1', '0'],
      answer: 1,
      say: '5 above 3, and and, 2 above 4. 1 or 0?',
      cap: [[4.6, 'One side is false: 0']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Join checks: {AND, OR, NOT}',
      pic: 'credit-card',
      cards: [
        ['PIN right + money in', '&& both needed'],
        ['Pay by cash or UPI', '|| one is enough'],
        ['Card NOT blocked', '! flips 1 and 0'],
      ],
      say: 'ATM cash needs the right PIN and enough balance. To pay, cash or UPI, either works.',
    },
    {
      kind: 'watch',
      d: 13,
      head: '`&&` `||` `!` in {action}',
      code: ['int pinOk = 1, money = 0;', 'printf("%d ", pinOk && money);', 'printf("%d ", pinOk || money);', 'printf("%d", !money);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'pinOk', t: 'int', v: '1' }, { n: 'money', t: 'int', v: '0' }] },
        { at: 3.7, ln: 2, check: ['pinOk && money', false] },
        { at: 6, out: '0 ' },
        { at: 6.9, ln: 3, check: ['pinOk || money', true] },
        { at: 9.2, out: '0 1 ' },
        { at: 10.1, ln: 4, check: ['!money', true] },
        { at: 11.4, out: '0 1 1' },
      ],
      say: 'PIN is right, but balance is 0. And and needs both, so 0. Or or needs one, so 1. Not flips 0 to 1.',
    },
    {
      kind: 'watch',
      d: 12,
      head: 'Range check: {18 to 60}',
      code: ['int age = 75;', 'printf("%d ", 18 <= age <= 60);', 'printf("%d", age >= 18 && age <= 60);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'age', t: 'int', v: '75' }] },
        { at: 3.3, ln: 2 },
        { at: 4.5, out: '1 ', mark: { ln: 2, s: 'bad' } },
        { at: 6.5, ln: 3, check: ['age <= 60', false] },
        { at: 9.4, out: '1 0' },
      ],
      say: 'Is 75 between 18 and 60? The maths way wrongly says 1. Split it with and and, and C says 0.',
      cap: [[4.8, 'It checks 1 <= 60. Oops']],
    },
    {
      kind: 'watch',
      d: 7,
      head: 'Non-zero means {true}',
      code: ['printf("%d %d", !5, 5 && 3);'],
      steps: [
        { at: 0.3, ln: 1 },
        { at: 1.3, check: ['!5', false] },
        { at: 2.8, check: ['5 && 3', true] },
        { at: 4.4, out: '0 1' },
      ],
      say: 'Non-zero is true: not 5 is 0, 5 and and 3 is 1.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`&&`', 'AND: both true'],
        ['`||`', 'OR: one is enough'],
        ['`!`', 'NOT: flips 1 and 0'],
      ],
      say: 'And and needs both. Or or needs one. Not flips the answer.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int m = 150;', 'int valid = m >= 0 || m <= 100;', 'printf("%d", valid);'],
      bad: 2,
      options: ['int valid = m >= 0 && m <= 100;', 'int valid = m >= 0 | m <= 100;'],
      answer: 0,
      why: 'With ||, one true side is enough, so 150 passes. A range needs both sides true: use &&.',
      say: 'Bug hunt! 150 marks out of 100 shows as valid. Find the wrong line.',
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
    int pinOk = 1, balance = 500, amount = 300;
    int cash = pinOk && balance >= amount;
    printf("Cash given: %d\\n", cash);
    amount = 800;
    cash = pinOk && balance >= amount;
    printf("Cash given: %d\\n", cash);
    printf("Card blocked: %d\\n", !pinOk);
    return 0;
}`,
  },
  more: [
    {
      code: ['int rain = 1, holiday = 0;', 'int noClass = rain && holiday;', 'printf("%d", noClass);  // want 1'],
      bad: 2,
      options: ['int noClass = rain || holiday;', 'int noClass = !rain;'],
      answer: 0,
      why: 'Either one is enough to cancel class, so use ||. && needs both to be true.',
    },
    {
      code: ['int x = 0;', 'int r = 100 / x > 5 && x != 0;', 'printf("%d", r);'],
      bad: 2,
      options: ['int r = x != 0 && 100 / x > 5;', 'int r = 100 / x > 5 || x != 0;'],
      answer: 0,
      why: 'C checks left to right and stops early. Put x != 0 first, so 100 / x never runs when x is 0.',
    },
  ],
};
export default short;
