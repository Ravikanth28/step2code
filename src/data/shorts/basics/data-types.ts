import type { Short } from '../types';

const short: Short = {
  slug: 'data-types',
  title: 'Data types',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Auto meter shows {₹47.50}. Store it in an `int`?',
      options: ['47.50', '47'],
      answer: 1,
      say: 'Fare 47.50 goes into an int. What prints?',
      cap: [[4.6, 'Why 47? Watch']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'One auto, {3 types}',
      pic: 'auto',
      cards: [
        ['Fare ₹47.50', 'float'],
        ['Passengers 3', 'int'],
        ['Seat A', 'char'],
      ],
      say: 'One ride, three types. Fare has decimals, passengers are whole, the seat is one letter.',
      cap: [[6, 'Each data gets its own type']],
    },
    {
      kind: 'memory',
      d: 12,
      head: 'Space in {RAM}',
      rows: [
        { label: 'int', cells: 4, note: '4 bytes' },
        { label: 'float', cells: 4, note: '4 bytes' },
        { label: 'char', cells: 1, note: '1 byte' },
      ],
      foot: '1 box = 1 byte',
      say: 'Each type takes space in RAM. An int takes four bytes. A float also takes four bytes. A char takes just one byte.',
      cap: [[9, 'Small data, small box']],
    },
    {
      kind: 'watch',
      d: 13,
      head: 'Watch the {.50}',
      code: ['int fare = 47.50;', 'printf("%d", fare);'],
      steps: [
        { at: 0.4, ln: 1 },
        { at: 1, vars: [{ n: 'fare', t: 'int', v: '47', lost: '.50', s: 'bad' }] },
        { at: 6, ln: 2 },
        { at: 7.5, out: '47' },
      ],
      say: 'Now we put 47.50 into an int box. The point 50 cannot fit, so it falls off. printf shows only 47.',
      cap: [[9.5, 'Decimal .50 lost!']],
    },
    {
      kind: 'watch',
      d: 7,
      head: 'Use {float}',
      code: ['float fare = 47.50;', 'printf("%.2f", fare);'],
      steps: [
        { at: 0.3, ln: 1, mark: { ln: 1, s: 'good' } },
        { at: 0.8, vars: [{ n: 'fare', t: 'float', v: '47.50', s: 'good' }] },
        { at: 2.6, ln: 2 },
        { at: 3.2, out: '47.50' },
      ],
      say: 'Use a float. The decimal stays, and printf shows 47.50.',
      cap: [[4, 'float keeps the decimal']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['int', 'whole numbers'],
        ['float', 'decimals'],
        ['char', 'one letter'],
      ],
      say: 'int for whole numbers, float for decimals, char for one letter.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int seats = 3;', 'int fare = 47.50;', 'printf("%.2f", fare);'],
      bad: 2,
      options: ['char fare = 47.50;', 'float fare = 47.50;'],
      answer: 1,
      why: 'fare has a decimal, so it must be a float. An int drops the .50, and %.2f needs a float.',
      say: 'Bug hunt! One line is wrong. Tap the right fix before time runs out.',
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
    int passengers = 3;
    float fare = 47.50;
    char seat = 'A';
    printf("Passengers: %d\\n", passengers);
    printf("Fare: %.2f\\n", fare);
    printf("Seat: %c\\n", seat);
    return 0;
}`,
  },
  more: [
    {
      code: ['char grade = "A";', 'printf("%c", grade);'],
      bad: 1,
      options: ["char grade = 'A';", 'char grade = A;'],
      answer: 0,
      why: 'A char holds one letter in single quotes. Double quotes make a string.',
    },
    {
      code: ['float price = 12.5;', 'printf("%d", price);'],
      bad: 2,
      options: ['printf("%f", price);', 'printf("%c", price);'],
      answer: 0,
      why: '%d is the blank for an int. A float needs %f.',
    },
  ],
};
export default short;
