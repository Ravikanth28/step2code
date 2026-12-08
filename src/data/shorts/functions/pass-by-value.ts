import type { Short } from '../types';

const short: Short = {
  slug: 'pass-by-value',
  title: 'Pass by value',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: '{m} is 60. After `addBonus(m);` m is?',
      code: ['void addBonus(int marks) {', '  marks = marks + 5;', '}'],
      options: ['65', '60'],
      answer: 1,
      say: 'm is 60. After addBonus of m, what is m?',
      cap: [[4.6, 'Still 60! Why?']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'You pass a {photocopy}',
      pic: 'copy',
      cards: [
        ['Original marksheet', 'm in main'],
        ['Xerox copy', 'parameter marks'],
        ['Office writes on it', 'marks changes'],
        ['Original stays clean', 'm stays 60'],
      ],
      say: 'The office gets a xerox of your marksheet. Writing on it never changes your original.',
      cap: [[6.2, 'Values are photocopied']],
    },
    {
      kind: 'watch',
      d: 14,
      head: 'The function gets a {copy}',
      code: ['void addBonus(int marks) {', '  marks = marks + 5;', '}', 'int m = 60;', 'addBonus(m);', 'printf("%d", m);'],
      steps: [
        { at: 0.3, ln: 4, vars: [{ n: 'm', t: 'main', v: '60' }] },
        { at: 2, ln: 5 },
        { at: 3, ln: 1, vars: [{ n: 'm', t: 'main', v: '60' }, { n: 'marks', t: 'copy', v: '60', s: 'hot' }] },
        { at: 5.2, ln: 2, vars: [{ n: 'm', t: 'main', v: '60' }, { n: 'marks', t: 'copy', v: '65', s: 'hot' }] },
        { at: 9.3, ln: 6, vars: [{ n: 'm', t: 'main', v: '60', s: 'good' }] },
        { at: 11, out: '60' },
      ],
      say: 'm is 60. The call copies 60 into marks. marks becomes 65, but only the copy changed. After the call, m is still 60.',
      cap: [[7.4, 'Only the copy changed']],
    },
    {
      kind: 'memory',
      d: 7,
      head: 'Two boxes, {two places}',
      rows: [
        { label: 'm', cells: 4, note: 'in main · 60' },
        { label: 'marks', cells: 4, note: 'in addBonus · copy' },
      ],
      foot: 'Change one, the other stays',
      say: 'm and marks are two separate boxes, so changing one never touches the other.',
    },
    {
      kind: 'watch',
      d: 10,
      head: 'Want the change? {Return it}',
      code: ['int addBonus(int marks) {', '  int b = marks + 5;', '  return b;', '}', 'int m = 60;', 'm = addBonus(m);', 'printf("%d", m);'],
      steps: [
        { at: 0.3, ln: 5, vars: [{ n: 'm', t: 'main', v: '60' }] },
        { at: 1.4, ln: 3, vars: [{ n: 'm', t: 'main', v: '60' }, { n: 'b', t: 'local', v: '65', s: 'hot' }] },
        { at: 3.2, ln: 6, mark: { ln: 6, s: 'good' } },
        { at: 5.4, vars: [{ n: 'm', t: 'main', v: '65', s: 'good' }] },
        { at: 6.6, ln: 7, out: '65' },
      ],
      say: 'Return the new value and store it: m equals addBonus of m. Now m is 65.',
      cap: [[7.6, 'x = f(x) keeps the change']],
    },
    {
      kind: 'rule',
      d: 6,
      head: 'Values are {photocopied}',
      lines: [
        ['`f(x)`', 'gets a copy of x'],
        ['change inside', 'only the copy'],
        ['`x = f(x);`', 'keep the change'],
        ['arrays', 'lent, not copied'],
      ],
      say: 'Functions get copies, so return the change and store it.',
    },
    {
      kind: 'bug',
      d: 11,
      code: ['int addBonus(int marks) {', '  int b = marks + 5;', '  return b;', '}', 'int m = 60;', 'addBonus(m);', 'printf("%d", m);'],
      bad: 6,
      options: ['m = addBonus(m);', 'addBonus(m + 5);', 'int addBonus(m);'],
      answer: 0,
      why: 'addBonus returns 65, but nobody stored it. m = addBonus(m); keeps the new value.',
      say: 'Bug hunt! This prints 60, not 65. Find the line and fix it.',
    },
    {
      kind: 'finish',
      d: 7,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

void swap(int a, int b) {
    int t = a;
    a = b;
    b = t;
    printf("inside swap: a = %d, b = %d\\n", a, b);
}

int addBonus(int marks) {
    marks = marks + 5;
    return marks;
}

int main() {
    int x = 10, y = 20;
    swap(x, y);
    printf("in main: x = %d, y = %d\\n", x, y);

    int m = 60;
    addBonus(m);
    printf("not stored: m = %d\\n", m);
    m = addBonus(m);
    printf("m = addBonus(m): m = %d\\n", m);
    return 0;
}`,
  },
  more: [
    {
      code: ['int addTax(int p) {', '  int t = p + 18;', '  return t;', '}', 'int bill = 100;', 'bill = addTax(bill);', 'printf("%d", p);'],
      bad: 7,
      options: ['printf("%d", bill);', 'printf("%d", addTax);'],
      answer: 0,
      why: 'p is the copy inside addTax, and it is gone after the call. main has its own bill.',
    },
    {
      code: ['void half(int n) {', '  int h = n / 2;', '  return h;', '}', 'int rice = 10;', 'rice = half(rice);'],
      bad: 1,
      options: ['int half(int n) {', 'half(int n) {'],
      answer: 0,
      why: 'To send the new value back to main, the function must return an int, not void.',
    },
  ],
};
export default short;
