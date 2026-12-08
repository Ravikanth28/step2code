import type { Short } from '../types';

// The watch scenes read keyboard input, so their code is a full main() (the checker cannot feed input to a
// snippet). Their outputs were checked by running each program with the input shown (19, then 12 30, then 8.7).
const short: Short = {
  slug: 'scanf',
  title: 'scanf',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'What is {missing} here?',
      code: ['int age;', 'scanf("%d", age);'],
      options: ['*', '&', '#'],
      answer: 1,
      say: 'This scanf crashes. Which symbol is missing before age?',
      cap: [[4.6, '& gives the address']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'scanf needs an {address}',
      pic: 'smartphone',
      cards: [
        ['Your mobile number', '&age, the address'],
        ['₹199 recharge', 'the typed value'],
        ['Balance reaches you', 'stored in age'],
      ],
      say: 'To recharge a phone, the shop needs its number. scanf needs an address too.',
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Keyboard to the {box}',
      code: ['int main() {', '  int age;', '  printf("Age? ");', '  scanf("%d", &age);', '  printf("Next year %d", age + 1);', '}'],
      steps: [
        { at: 0.3, ln: 2, vars: [{ n: 'age', t: 'int', v: '?' }] },
        { at: 0.9, ln: 3 },
        { at: 1.4, out: 'Age? ' },
        { at: 2.4, ln: 4 },
        { at: 3.8, out: 'Age? 19' },
        { at: 5.5, vars: [{ n: 'age', t: 'int', v: '19', s: 'hot' }] },
        { at: 9.4, ln: 5 },
        { at: 10.4, out: 'Age? 19\nNext year 20' },
      ],
      say: 'printf asks the question. scanf waits, you type 19, and it goes into the box at the address of age. Next year is 20.',
      cap: [[6.5, '&age = where age lives']],
    },
    {
      kind: 'watch',
      d: 11,
      head: 'Two values, {one} scanf',
      code: ['int main() {', '  int a, b;', '  scanf("%d %d", &a, &b);', '  printf("Sum %d", a + b);', '}'],
      steps: [
        { at: 0.3, ln: 2, vars: [{ n: 'a', t: 'int', v: '?' }, { n: 'b', t: 'int', v: '?' }] },
        { at: 1.2, ln: 3 },
        { at: 4.5, out: '12 30' },
        { at: 5.5, vars: [{ n: 'a', t: 'int', v: '12', s: 'hot' }, { n: 'b', t: 'int', v: '30', s: 'hot' }] },
        { at: 7, ln: 4 },
        { at: 8, out: '12 30\nSum 42' },
      ],
      say: 'Two percent d, two addresses, in the same order. Type 12 and 30, and the sum is 42.',
      cap: [[2.5, 'One & for each box']],
    },
    {
      kind: 'watch',
      d: 8,
      head: '`double`? Use {%lf}',
      code: ['int main() {', '  double cgpa;', '  scanf("%lf", &cgpa);', '  printf("CGPA %.1f", cgpa);', '}'],
      steps: [
        { at: 0.3, ln: 2, vars: [{ n: 'cgpa', t: 'double', v: '?' }] },
        { at: 1.2, ln: 3 },
        { at: 2.8, out: '8.7', vars: [{ n: 'cgpa', t: 'double', v: '8.7', s: 'hot' }] },
        { at: 4, ln: 4 },
        { at: 4.8, out: '8.7\nCGPA 8.7' },
      ],
      say: 'For a double, scanf needs percent l f. printf is happy with percent f.',
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['`&age`', 'where to store it'],
        ['`%d %f %c`', 'int, float, char'],
        ['`%lf`', 'double, in scanf'],
        ['printf first', 'scanf only waits'],
      ],
      say: 'scanf saves, give it an address. Ask with printf first, scanf only waits.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['double cgpa;', 'scanf("%f", &cgpa);', 'printf("%.1f", cgpa);'],
      bad: 2,
      options: ['scanf("%lf", &cgpa);', 'scanf("%d", &cgpa);'],
      answer: 0,
      why: 'cgpa is a double, so scanf needs %lf. %f fills it like a float and gives a wrong value.',
      say: 'Bug hunt! You type 8.7, but it prints a wrong number. Tap the fix.',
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
    int age;
    double cgpa;
    printf("Enter your age: ");
    scanf("%d", &age);
    printf("Enter your CGPA: ");
    scanf("%lf", &cgpa);
    printf("Age %d, CGPA %.1f\\n", age, cgpa);
    printf("Next year you will be %d\\n", age + 1);
    return 0;
}`,
    input: '19\n8.7',
  },
  more: [
    {
      code: ['int marks;', 'scanf("%d", marks);', 'printf("%d", marks);'],
      bad: 2,
      options: ['scanf("%d", &marks);', 'scanf("%d", *marks);'],
      answer: 0,
      why: 'scanf must know where the box is, so it needs the address: &marks.',
    },
    {
      code: ['int age;', 'scanf("Age: %d", &age);', 'printf("%d", age);'],
      bad: 2,
      options: ['scanf("%d", &age);', 'scanf("%d", age);'],
      answer: 0,
      why: 'scanf prints nothing. Put the question in a printf and keep only %d in scanf.',
    },
  ],
};
export default short;
