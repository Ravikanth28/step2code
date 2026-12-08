import type { Short } from '../types';

const short: Short = {
  slug: 'how-a-computer-works',
  title: 'How a computer runs code',
  scenes: [
    {
      kind: 'hook',
      d: 7,
      q: 'Where do {variables} live while it runs?',
      options: ['Hard disk', 'RAM', 'Monitor'],
      answer: 1,
      say: 'Your program is running. Where do its variables live?',
      cap: [[4.6, 'In RAM. Watch why']],
    },
    {
      kind: 'story',
      d: 8,
      head: 'Four parts, like an {exam}',
      pic: 'brain',
      cards: [
        ['Question paper', 'input'],
        ['Your brain', 'CPU'],
        ['Rough sheet', 'RAM'],
        ['Answer sheet', 'output'],
      ],
      say: 'Question paper is input, your brain is the CPU, rough sheet is RAM, answers are output.',
      cap: [[6.6, 'RAM clears when it ends']],
    },
    {
      kind: 'watch',
      d: 14,
      head: 'Inside the {computer}',
      code: ['int a = 5, b = 7;', 'int sum = a + b;', 'printf("Sum = %d", sum);'],
      steps: [
        { at: 0.3, ln: 1 },
        { at: 1.2, vars: [{ n: 'a', t: 'int', v: '5' }, { n: 'b', t: 'int', v: '7' }] },
        { at: 3.7, ln: 2, vars: [{ n: 'a', t: 'int', v: '5', s: 'hot' }, { n: 'b', t: 'int', v: '7', s: 'hot' }] },
        { at: 7.6, vars: [{ n: 'a', t: 'int', v: '5' }, { n: 'b', t: 'int', v: '7' }, { n: 'sum', t: 'int', v: '12', s: 'hot' }] },
        { at: 9.9, ln: 3 },
        { at: 11.2, out: 'Sum = 12' },
      ],
      say: 'a and b get boxes in RAM. The CPU reads 5 and 7, adds them, and stores 12 in sum. printf sends it to the screen.',
      cap: [
        [1.8, 'Variables live in RAM'],
        [6, 'The ALU in the CPU adds'],
      ],
    },
    {
      kind: 'memory',
      d: 9,
      head: 'Inside, all is {0 and 1}',
      rows: [
        { label: '5', cells: 8, note: 'one byte', vals: ['0', '0', '0', '0', '0', '1', '0', '1'] },
        { label: "'A'", cells: 8, note: 'stored as 65', vals: ['0', '1', '0', '0', '0', '0', '0', '1'] },
        { label: '255', cells: 8, note: 'all bits on', vals: ['1', '1', '1', '1', '1', '1', '1', '1'] },
      ],
      foot: '8 bits = 1 byte',
      say: 'Inside, everything is bits, 0 or 1. Eight bits make one byte, and A is just 65.',
    },
    {
      kind: 'story',
      d: 9,
      head: 'The {compiler} translates',
      pic: 'code',
      pic2: 'binary',
      cards: [
        ['Your C code', 'printf, int, ;'],
        ['Compiler (gcc)', 'checks + translates'],
        ['CPU runs', 'machine code: 0s, 1s'],
      ],
      say: 'The CPU cannot read C, so the compiler checks your code and turns it into 0s and 1s.',
      cap: [[7.2, 'Errors stop the build']],
    },
    {
      kind: 'rule',
      d: 7,
      head: 'Remember {this}',
      lines: [
        ['Input', 'keyboard, touch'],
        ['CPU', 'does the work'],
        ['RAM', 'variables, for now'],
        ['Output', 'screen'],
      ],
      say: 'Input comes in, the CPU works, RAM holds variables, output goes out.',
    },
    {
      kind: 'bug',
      d: 9,
      code: ['int a = 5, b = 7;', 'int sum = a + b;', 'printf("%d", total);'],
      bad: 3,
      options: ['printf("%d", sum);', 'printf("%d", Sum);'],
      answer: 0,
      why: 'There is no box called total in RAM. The compiler stops with an error before anything runs.',
      say: 'Bug hunt! The compiler refuses to build this. Tap the fix before time runs out.',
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
    int a, b, sum;
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);
    sum = a + b;
    printf("Sum = %d\\n", sum);
    return 0;
}`,
    input: '5 7',
  },
  more: [
    {
      code: ['int a = 5, b = 7;', 'int sum = a + b;', 'printf("Sum = %d, sum);'],
      bad: 3,
      options: ['printf("Sum = %d", sum);', "printf('Sum = %d', sum);"],
      answer: 0,
      why: 'Text must start and end with a double quote, or the compiler cannot build the program.',
    },
    {
      code: ['int a = 5, b = 7;', 'sum = a + b;', 'printf("%d", sum);'],
      bad: 2,
      options: ['int sum = a + b;', 'int = a + b;'],
      answer: 0,
      why: 'sum needs its own box in RAM first, so declare it with int. Otherwise the compiler stops with an error.',
    },
  ],
};
export default short;
