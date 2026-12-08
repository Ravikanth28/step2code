import type { Short } from '../types';

const short: Short = {
  slug: 'return-values',
  title: 'Return values',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What does `max(3, 9) * 2` give?',
      code: ['int max(int a, int b) {', '  if (a > b) return a;', '  return b;', '}'],
      options: ['9', '18', 'Error'],
      answer: 1,
      say: 'max of 3 and 9, times 2. What is the answer?',
      cap: [[4.6, 'The call became 9!']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'A function can {answer back}',
      pic: 'scale',
      cards: [
        ['Step on the machine', 'call the function'],
        ['Ticket comes out', 'return w;'],
        ['Keep the ticket', 'w = weigh();'],
      ],
      say: 'A weighing machine does the work and gives back one ticket, your weight.',
      cap: [[6, 'One value comes back']],
    },
    {
      kind: 'watch',
      d: 14,
      head: 'The call {becomes} the answer',
      code: ['int max(int a, int b) {', '  if (a > b) return a;', '  return b;', '}', 'int m = max(17, 42);', 'printf("%d", m);'],
      steps: [
        { at: 0.4, ln: 5 },
        { at: 1.4, ln: 1, vars: [{ n: 'a', t: 'int', v: '17' }, { n: 'b', t: 'int', v: '42' }] },
        { at: 3.8, ln: 2, check: ['a > b', false] },
        { at: 5.8, ln: 3, check: null, vars: [{ n: 'a', t: 'int', v: '17' }, { n: 'b', t: 'int', v: '42', s: 'hot' }] },
        { at: 8.8, ln: 5, vars: [{ n: 'm', t: 'int', v: '42', s: 'hot' }] },
        { at: 11, ln: 6, out: '42' },
      ],
      say: 'main calls max with 17 and 42. Is 17 bigger? No, so return b sends 42 back. The call becomes 42, and printf shows it.',
      cap: [[9.5, 'max(17, 42) became 42']],
    },
    {
      kind: 'watch',
      d: 10,
      head: '`return` {ends} the function',
      code: ['int check(int n) {', '  if (n < 0) return -1;', '  return 1;', '  printf("never");', '}', 'printf("%d", check(-5));'],
      steps: [
        { at: 0.4, ln: 6 },
        { at: 1.2, ln: 1, vars: [{ n: 'n', t: 'int', v: '-5' }] },
        { at: 2.6, ln: 2, check: ['n < 0', true] },
        { at: 5.2, ln: 6, check: null, vars: null, out: '-1' },
        { at: 7, mark: { ln: 4, s: 'bad' } },
      ],
      say: 'n is minus 5, so the first return runs, and the function stops there. Later lines never run.',
      cap: [[7.2, 'return = send back + stop']],
    },
    {
      kind: 'watch',
      d: 8,
      head: 'The type of the {answer}',
      code: ['float half(int n) {', '  float h = n / 2.0;', '  return h;', '}', 'printf("%.1f", half(7));'],
      steps: [
        { at: 0.3, ln: 1, mark: { ln: 1, s: 'good' } },
        { at: 3.4, ln: 2, vars: [{ n: 'n', t: 'int', v: '7' }, { n: 'h', t: 'float', v: '3.5', s: 'hot' }] },
        { at: 4.6, ln: 3 },
        { at: 5.4, ln: 5, vars: null, out: '3.5' },
      ],
      say: "The word before the name is the answer's type. float half gives back 3.5.",
      cap: [[5.6, 'float keeps the .5']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Remember {return}',
      lines: [
        ['`int f(…)`', 'the answer is an int'],
        ['`return x;`', 'send back and stop'],
        ['`m = f(…);`', 'm gets the answer'],
        ['one value', 'only one comes back'],
      ],
      say: 'return sends back one value and stops the function.',
    },
    {
      kind: 'bug',
      d: 10,
      code: ['int square(int x) {', '  int s = x * x;', '}', 'printf("%d", square(4));'],
      bad: 2,
      options: ['  return x * x;', '  printf("%d", x * x);', '  x * x;'],
      answer: 0,
      why: 'Without return, square gives back garbage. return x * x; sends 16 back to the call.',
      say: 'Bug hunt! square should give back 16, but prints garbage. Tap the fix.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int max(int a, int b) {
    if (a > b) return a;
    return b;
}

float average(int a, int b, int c) {
    return (a + b + c) / 3.0;
}

int main() {
    int m = max(17, 42);
    printf("Bigger: %d\\n", m);
    printf("Biggest of three: %d\\n", max(max(17, 42), 30));
    printf("Double of max: %d\\n", max(3, 9) * 2);
    printf("Average: %.2f\\n", average(78, 85, 90));
    return 0;
}`,
  },
  more: [
    {
      code: ['void max(int a, int b) {', '  if (a > b) return a;', '  return b;', '}'],
      bad: 1,
      options: ['int max(int a, int b) {', 'max(int a, int b) {'],
      answer: 0,
      why: 'A void function gives nothing back. To return a, the return type must be int.',
    },
    {
      code: ['int avg(int a, int b) {', '  return (a + b) / 2.0;', '}', 'printf("%.1f", avg(3, 4));'],
      bad: 1,
      options: ['float avg(int a, int b) {', 'int avg(float a, float b) {'],
      answer: 0,
      why: 'The answer is changed to the return type. An int return cuts the .5, so make it float.',
    },
  ],
};
export default short;
