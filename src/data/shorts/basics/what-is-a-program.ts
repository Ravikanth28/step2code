import type { Short } from '../types';

const short: Short = {
  slug: 'what-is-a-program',
  title: 'What is a program?',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Marks change {after} printf. What prints?',
      code: ['int m = 80;', 'printf("%d", m);', 'm = 90;'],
      options: ['80', '90'],
      answer: 0,
      say: 'Marks become 90 after printf. Will it print 80 or 90?',
      cap: [[4.6, 'Just 80. Watch why']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A program is a {recipe}',
      pic: 'chef',
      cards: [
        ['Dosa recipe', 'program'],
        ['Heat tawa, pour batter', 'instructions'],
        ['Cook follows in order', 'runs top to bottom'],
      ],
      say: 'A program is like a dosa recipe: small, clear steps, done in order, top to bottom.',
      cap: [[6.5, 'Steps run in order']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'One step, {one line}',
      code: ['int plates = 3;', 'int dosa = plates * 2;', 'printf("%d dosas", dosa);'],
      steps: [
        { at: 2.8, ln: 1 },
        { at: 3.6, vars: [{ n: 'plates', t: 'int', v: '3' }] },
        { at: 5.3, ln: 2 },
        { at: 6.3, vars: [{ n: 'plates', t: 'int', v: '3' }, { n: 'dosa', t: 'int', v: '6', s: 'hot' }] },
        { at: 7.5, ln: 3 },
        { at: 8.2, out: '6 dosas' },
      ],
      say: 'Each step is one line. Line 1 sets plates to 3, line 2 makes 6 dosas, line 3 prints it.',
      cap: [[9.2, 'Top to bottom, in order']],
    },
    {
      kind: 'watch',
      d: 12,
      head: 'Order {matters}',
      code: ['int m = 80;', 'printf("%d", m);', 'm = 90;'],
      steps: [
        { at: 0.3, ln: 1 },
        { at: 1.4, vars: [{ n: 'm', t: 'int', v: '80' }] },
        { at: 3.3, ln: 2 },
        { at: 5, out: '80' },
        { at: 8.2, ln: 3 },
        { at: 9.2, vars: [{ n: 'm', t: 'int', v: '90', s: 'hot' }] },
      ],
      say: 'Line 1 puts 80 in m. Line 2 prints it, so 80 is on the screen. Only then m becomes 90, too late.',
      cap: [[10.2, 'C never looks ahead']],
    },
    {
      kind: 'watch',
      d: 7,
      head: 'Fix: change, {then} print',
      code: ['int m = 80;', 'm = 90;', 'printf("%d", m);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'm', t: 'int', v: '80' }] },
        { at: 1.5, ln: 2, mark: { ln: 2, s: 'good' }, vars: [{ n: 'm', t: 'int', v: '90', s: 'good' }] },
        { at: 2.8, ln: 3 },
        { at: 4.2, out: '90' },
      ],
      say: 'Swap the order: change first, then print. Now it shows 90.',
    },
    {
      kind: 'rule',
      d: 8,
      head: 'Remember {this}',
      lines: [
        ['Program', 'steps written in C'],
        ['Order', 'top to bottom, exactly'],
        ['Algorithm', 'the plan in English'],
      ],
      say: 'The computer follows your steps exactly, in order. The algorithm is your plan in English.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['int plates = 3;', 'int dosa;', 'printf("%d dosas", dosa);'],
      bad: 2,
      options: ['int dosa = plates * 2;', 'int dosa == 6;'],
      answer: 0,
      why: 'dosa was never worked out. The computer never guesses a missing step: you must write it.',
      say: 'Bug hunt! It should print 6 dosas, but prints junk. Find the missing step.',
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
    int plates = 3;
    int dosa = plates * 2;
    printf("Plates: %d\\n", plates);
    printf("Dosas to make: %d\\n", dosa);
    return 0;
}`,
  },
  more: [
    {
      code: ['int price = 50;', 'int qty = 2;', 'int bill = price + qty;', 'printf("%d", bill);  // want 100'],
      bad: 3,
      options: ['int bill = price * qty;', 'int bill = price - qty;'],
      answer: 0,
      why: 'The computer does exactly what you write. Price times quantity needs *, not +.',
    },
    {
      code: ['int km = 12;', 'printf("%d km", kms);'],
      bad: 2,
      options: ['printf("%d km", km);', 'printf("%d km", KM);'],
      answer: 0,
      why: 'The computer never guesses what you meant. There is no kms; the box is called km.',
    },
  ],
};
export default short;
