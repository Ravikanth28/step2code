import type { Short } from '../types';

const short: Short = {
  slug: 'printf',
  title: 'printf',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What does this {print}?',
      code: ['int tea = 12;', 'printf("Tea Rs.%d", tea);'],
      options: ['Tea Rs.%d', 'Tea Rs.12', 'Tea Rs.tea'],
      answer: 1,
      say: 'Will this print percent d, the word tea, or the price? Guess!',
      cap: [[4.6, '%d became 12. Why?']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'printf fills the {blanks}',
      pic: 'board',
      cards: [
        ['Blank on the board', '%d  %f  %c'],
        ['Price written in', 'the value'],
        ['People read the board', 'the screen'],
      ],
      say: 'printf is a price board. It has blanks, and a value fills each blank.',
    },
    {
      kind: 'watch',
      d: 16,
      head: 'The value goes into the {blank}',
      code: ['int tea = 12;', 'printf("Tea Rs.%d", tea);'],
      steps: [
        { at: 0.4, ln: 1 },
        { at: 1, vars: [{ n: 'tea', t: 'int', v: '12' }] },
        { at: 5, ln: 2 },
        { at: 6, vars: [{ n: 'tea', t: 'int', v: '12', s: 'hot' }] },
        { at: 8.5, out: 'Tea Rs.12' },
      ],
      say: 'tea holds 12. printf prints the text as it is. When it reaches percent d, it takes the value of tea and writes 12 in that blank.',
      cap: [[9.5, '%d is the blank for an int']],
    },
    {
      kind: 'watch',
      d: 12,
      head: 'One blank for {each value}',
      code: ['int tea = 12;', 'float vada = 7.5;', "char size = 'L';", 'printf("%d %.1f %c", tea, vada, size);'],
      steps: [
        { at: 0.3, ln: 1, vars: [{ n: 'tea', t: 'int', v: '12' }] },
        { at: 1.5, ln: 2, vars: [{ n: 'tea', t: 'int', v: '12' }, { n: 'vada', t: 'float', v: '7.5' }] },
        { at: 2.7, ln: 3, vars: [{ n: 'tea', t: 'int', v: '12' }, { n: 'vada', t: 'float', v: '7.5' }, { n: 'size', t: 'char', v: "'L'" }] },
        { at: 4.5, ln: 4 },
        { at: 6, out: '12 7.5 L' },
      ],
      say: 'More values, more blanks. Percent d for int, percent f for float, percent c for char. They fill left to right.',
      cap: [[8, 'Blanks fill left to right']],
    },
    {
      kind: 'rule',
      d: 8,
      head: 'Remember {the blanks}',
      lines: [
        ['%d', 'int'],
        ['%f', 'float'],
        ['%c', 'char'],
        ['\\n', 'new line'],
      ],
      say: 'Percent d for int, percent f for float, percent c for char. Backslash n, new line.',
    },
    {
      kind: 'bug',
      d: 11,
      code: ['float vada = 7.5;', 'printf("%d", vada);'],
      bad: 2,
      options: ['printf("%f", vada);', 'printf("%c", vada);'],
      answer: 0,
      why: 'vada is a float, so its blank must be %f. With %d, printf prints a wrong number.',
      say: 'Bug hunt! This printf prints a strange number. Find the wrong line and tap the fix.',
    },
    {
      kind: 'finish',
      d: 8,
      say: 'Super! Now code it yourself, or swipe up for the next one.',
    },
  ],
  play: {
    code: `#include <stdio.h>

int main() {
    int tea = 12;
    float vada = 7.5;
    char size = 'L';
    printf("Tea Rs.%d\\n", tea);
    printf("Vada Rs.%.1f\\n", vada);
    printf("Size %c\\n", size);
    return 0;
}`,
  },
  more: [
    {
      code: ['int a = 5, b = 6;', 'printf("%d %d", a);'],
      bad: 2,
      options: ['printf("%d %d", a, b);', 'printf("%d %d");'],
      answer: 0,
      why: 'Two blanks need two values, in the same order.',
    },
    {
      code: ['printf("Hello")', 'return 0;'],
      bad: 1,
      options: ['printf("Hello");', 'printf(Hello);'],
      answer: 0,
      why: 'Text goes inside double quotes, and every statement ends with a semicolon.',
    },
  ],
};
export default short;
