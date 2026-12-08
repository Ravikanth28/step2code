import type { Short } from '../types';

const short: Short = {
  slug: 'relational-operators',
  title: 'Relational operators',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What does this {print}?',
      code: ['printf("%d", 10 > 3);'],
      options: ['true', '1', '10 > 3'],
      answer: 1,
      say: 'Is 10 greater than 3? What does C actually print?',
      cap: [[4.6, 'C says yes with 1']],
    },
    {
      kind: 'story',
      d: 9,
      head: 'A {yes or no} question',
      pic: 'thermometer',
      cards: [
        ['Is 101 above 99?', '101 > 99 → 1'],
        ['Is 98 above 99?', '98 > 99 → 0'],
        ['Yes / No', '1 / 0'],
      ],
      say: 'Fever check: 101 above 99 is yes, so 1. 98 above 99 is no, so 0.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Every answer is {1 or 0}',
      code: ['int t = 101;', 'printf("%d ", t > 99);', 'printf("%d ", t == 99);', 'printf("%d", t != 99);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 't', t: 'int', v: '101' }] },
        { at: 2, ln: 2, check: ['t > 99', true] },
        { at: 3.8, out: '1 ' },
        { at: 4.7, ln: 3, check: ['t == 99', false] },
        { at: 6.5, out: '1 0 ' },
        { at: 7.5, ln: 4, check: ['t != 99', true] },
        { at: 9.5, out: '1 0 1' },
      ],
      say: 't is 101. Greater than 99, yes, 1. Equal equals 99, no, 0. Not equal to 99, yes, 1.',
      cap: [[11, '1 = true, 0 = false']],
    },
    {
      kind: 'watch',
      d: 11,
      head: '`=` stores, `==` {asks}',
      code: ['int t = 98;', 'int a = (t == 101);', 'int b = (t = 101);', 'printf("%d %d %d", a, b, t);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 't', t: 'int', v: '98' }] },
        { at: 1, ln: 2, check: ['t == 101', false] },
        { at: 4.4, vars: [{ n: 't', t: 'int', v: '98' }, { n: 'a', t: 'int', v: '0' }] },
        { at: 5.9, ln: 3, check: null },
        { at: 7.4, vars: [{ n: 't', t: 'int', v: '101', s: 'bad' }, { n: 'a', t: 'int', v: '0' }, { n: 'b', t: 'int', v: '101' }] },
        { at: 9.3, ln: 4 },
        { at: 9.9, out: '0 101 101' },
      ],
      say: 'Equal equals asks if t is 101, no, so a is 0. One equals stores 101 into t, and t changes!',
      cap: [[7.8, 'Oops: t was overwritten']],
    },
    {
      kind: 'watch',
      d: 7,
      head: '`<` or `<=`?',
      code: ['int age = 5;', 'printf("%d %d", age < 5, age <= 5);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'age', t: 'int', v: '5' }] },
        { at: 0.9, ln: 2, check: ['age < 5', false] },
        { at: 3, check: ['age <= 5', true] },
        { at: 4.6, out: '0 1' },
      ],
      say: 'Less than 5 is 0 for 5 itself, but less or equal gives 1.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Six {comparisons}',
      lines: [
        ['`<  >  <=  >=`', 'compare sizes'],
        ['`==`  `!=`', 'equal? not equal?'],
        ['Answer', '1 true, 0 false'],
      ],
      say: 'Every comparison answers 1 for yes and 0 for no. Two equals compares.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int runs = 4;', 'int six = (runs = 6);', 'printf("%d", six);'],
      bad: 2,
      options: ['int six = (runs == 6);', 'int six = (runs => 6);'],
      answer: 0,
      why: 'One = stores 6 in runs. To ask "is runs 6?" use ==, which gives 0 here.',
      say: 'Bug hunt! This should print 0, but it prints 6. Find the wrong line.',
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
    int temp = 101;
    printf("temp > 99   : %d\\n", temp > 99);
    printf("temp == 99  : %d\\n", temp == 99);
    printf("temp != 99  : %d\\n", temp != 99);
    printf("temp <= 101 : %d\\n", temp <= 101);
    return 0;
}`,
  },
  more: [
    {
      code: ['int x = 7;', 'int odd = (x % 2 = 1);', 'printf("%d", odd);'],
      bad: 2,
      options: ['int odd = (x % 2 == 1);', 'int odd = (x % 2 => 1);'],
      answer: 0,
      why: 'To compare, use ==. A single = tries to store into x % 2, which is not a box.',
    },
    {
      code: ['int marks = 40;', 'int pass = marks > 40;', 'printf("%d", pass);  // want 1'],
      bad: 2,
      options: ['int pass = marks >= 40;', 'int pass = marks < 40;'],
      answer: 0,
      why: '40 is not greater than 40. To include 40 itself, use >=.',
    },
  ],
};
export default short;
